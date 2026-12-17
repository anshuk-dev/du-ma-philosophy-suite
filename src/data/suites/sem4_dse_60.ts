import type { CourseStudySuite } from '../../types/duSuite';

const suite: CourseStudySuite = {
  courseId: 'sem4_dse_60',
  code: 'DSE 60',
  semester: 4,
  title: 'Understanding Human Actions',
  guideWords:
    'Cause vs. Reason, Primary Reasons, Basic Actions, Wittgenstein on Will & Intention, Determinism vs. Freedom, Particulars vs. Universals vs. Processes, Event Quantification, Extension & Intension, Austin on Excuses',
  orientation: {
    simpleOverview:
      'Compare two scenes: in the first, you raise your arm to wave hello to a friend. In the second, your arm shoots up because a doctor tapped your knee reflex—or someone grabbed your wrist. Physically, your arm moved the exact same way, yet only the first was genuinely YOUR action! What turns a mere physical event into a human action? This course explores that puzzle from four angles. First, Donald Davidson and his critics ask whether reasons literally cause actions. Next, Ludwig Wittgenstein rejects hidden mental triggers, looking instead at how intentions live in ordinary human practices. Unit 3 asks what an action actually IS—a fleeting event, a repeatable type, or an unfolding process. Finally, Unit 4 inspects how our grammar of action-verbs, adverbs, and everyday excuses reveals what we hold each other responsible for.',
    simpleOverviewHi:
      'दो scene की तुलना कीजिए: पहले में आप किसी दोस्त को hello बोलने के लिए अपना हाथ उठाते हैं। दूसरे में डॉक्टर आपके घुटने पर reflex चेक करता है या कोई आपकी कलाई पकड़कर खींच देता है और आपका हाथ ऊपर उठ जाता है। दोनों बार शरीर की movement बिल्कुल एक जैसी हुई, लेकिन असली Human Action सिर्फ पहला वाला था! आखिर एक मामूली physical movement को इंसान का action कौन-सी चीज़ बनाती है? इस course में हम यही गुत्थी चार angles से सुलझाते हैं: पहले Donald Davidson और उनके critics पूछते हैं कि क्या हमारे reasons सचमुच action को cause करते हैं; फिर Ludwig Wittgenstein दिमाग के अंदर छुपे किसी mental trigger को खारिज करके दिखाते हैं कि intention हमारे रोज़मर्रा के human practices में बसती है; Unit 3 पूछता है कि action असल में क्या चीज़ है—एक event, repeatable type, या चलता हुआ process; और Unit 4 दिखाता है कि हमारी बोलचाल के action-verbs, adverbs और रोज़मर्रा के excuses हमारी responsibility का नक्शा कैसे बनाते हैं।',
    whatIsIt:
      'DSE 60: Understanding Human Actions (CBCS Crosswalk: PHIL 424) investigates the most intimate yet philosophically elusive boundary in human existence: the difference between something I genuinely DO (raising my hand, flipping a light switch, signing a pact) and something that merely HAPPENS to me (my arm jerking in a reflex spasm, stumbling on loose gravel). The course moves across four foundational debates: (1) whether rational explanations of action are disguised causal explanations (Davidson) or non-causal normative/teleological understandings (Danto, Tanney, Glock); (2) how Wittgenstein dismantles the Cartesian myth of inner “acts of will” and dissolves the free-will vs. determinism impasse by examining the grammar of intention, belief, and cause; (3) what metaphysical category actions actually belong to—unrepeatable event-particulars (Davidson), repeatable act-universals (Landesman), or unfolding processes and Aristotelian activities (Steward, Charles); and (4) whether the logical grammar of action-verbs, adverbs, and excuses (Davidson vs. Austin) holds the decisive key to action ontology and responsibility.',
    whyItMatters:
      'Every domain of human life—criminal law (mens rea vs. automatism), moral blame, political accountability, artificial agency, and personal self-understanding—hinges on knowing what makes a bodily movement an intentional action. Without a rigorous theory of action, we cannot separate acting FOR a reason from merely rationalizing an impulse after the fact; we cannot explain how an action can be intentional under one description (“flipping the switch”) yet unintentional under another (“alerting the prowler”); and we remain trapped between deterministic mechanism and mysterious ghostly volitions. Mastering DSE 60 equips you to dissect causal vs. non-causal language-games, test metaphysical claims against semantic structure, and see how ordinary excuses expose the hidden architecture of human agency.',
    unitArc:
      'Unit 1 opens with Donald Davidson’s revolutionary causal theory of primary reasons, paired with Arthur Danto’s regress argument for basic actions and contemporary non-causal critiques by Julia Tanney and H.-J. Glock. Unit 2 pivots to Ludwig Wittgenstein’s radical therapeutic alternative in the Philosophical Investigations, Cause and Effect, and On the Freedom of Will (illuminated by Michael Scott and Claudine Verheggen), replacing inner causal pushes with embedded customs, non-observational avowals, and grammatical clarity. Unit 3 shifts to the metaphysics of what is done: are actions coarse-grained Davidsonian event-particulars, Charles Landesman’s repeatable universals, or Helen Steward’s and David Charles’s dynamic processes and activities? Unit 4 brings the entire inquiry to the tribunal of language: Davidson’s existential event-quantification over action-verbs and adverbs contrasts with intensional opacity under intentional descriptions and J. L. Austin’s ordinary-language excavation of justifications, excuses, and “no modification without aberration.”',
    progressionLadder: [
      {
        tier: 'Basic',
        focus: 'Core Distinctions & Agency Vocabulary',
        competency:
          'Distinguish mere bodily happenings from intentional actions; define primary reasons (pro-attitude + belief), basic vs. non-basic actions, justifications vs. excuses, and Wittgenstein’s subtraction question.',
        diagnosticCheck:
          'Can you explain why flipping a switch and alerting a prowler can be one action intentional under one description and unintentional under another?'
      },
      {
        tier: 'Intermediate',
        focus: 'Textual Arguments & Rival Frameworks',
        competency:
          'Reconstruct Davidson’s “because” argument and reply to the Logical Connection Argument; trace Wittgenstein’s grammar of willing and intending (PI §§611–660); compare events, universals, and processes.',
        diagnosticCheck:
          'Can you show how Davidson avoids the Humean “separate existences” objection by distinguishing extensional events from intensional descriptions?'
      },
      {
        tier: 'Advanced',
        focus: 'Cross-Tradition Polemics & Counterexamples',
        competency:
          'Deploy deviant causal chains (Tanney), normative reason-realism (Glock), the imperfective paradox (Steward), variable polyadicity, and Austinian trouser-words against competing theories.',
        diagnosticCheck:
          'Can you demonstrate why adverb-dropping fails in standard predicate logic without event quantification, yet why “intentionally” resists simple extensional conjunction?'
      },
      {
        tier: 'Expert',
        focus: 'Doctoral Nuance, Synthesis & Exam Trap Mastery',
        competency:
          'Evaluate the Wittgenstein–Davidson convergence and divergence (Verheggen, Scott), integrate David Charles’s Aristotelian kinēsis/energeia distinction with process ontology, and dissolve determinism vs. indeterminism grammatically.',
        diagnosticCheck:
          'Can you articulate why treating “acting freely” as “being uncaused” misconstrues the grammar of both natural laws and human deliberation?'
      }
    ]
  },
  unitsContent: [
    {
      unitNumber: 1,
      unitTitle: 'Causal Theory of Actions',
      whatThisUnitCovers:
        'Examines the foundational clash between causal and non-causal theories of action explanation. Focuses on Davidson’s defense of primary reasons as causes (Actions, Reasons, and Causes), Danto’s structural distinction between basic and mediated actions (What We Can Do), and anti-causalist challenges centered on normativity, conceptual connections, and deviant causal chains (Glock; Tanney).',
      simpleIntro:
        'Why did you walk to the kitchen? "Because I wanted water and believed there was a pitcher on the counter." That sounds completely natural—yet what kind of "because" is that? Donald Davidson famously argued that your wanting and believing (your "primary reason") genuinely CAUSED your walk, just like lightning causes thunder! Unit 1 explores Davidson’s Causal Theory of Action alongside Arthur Danto’s "basic actions" (things we just do directly, like moving a finger, to do bigger things). Then Hans-Johann Glock and Julia Tanney push back hard, asking whether reasons justify actions rather than mechanically pushing them around.',
      simpleIntroHi:
        'आप किचन में क्यों गए? ’क्योंकि मुझे पानी पीना था और मुझे पता था कि काउंटर पर जग रखा है।’ सुनने में यह जवाब बिल्कुल सीधा लगता है, लेकिन इसमें लगा ’क्योंकि’ किस तरह का है? Donald Davidson ने मशहूर तरीके से कहा कि आपका चाहना और मानना—यानी आपका Primary Reason—सचमुच आपकी walk को cause करता है, ठीक वैसे ही जैसे बिजली चमकने से गड़गड़ाहट होती है। इस unit में आप Davidson की Causal Theory of Action और Arthur Danto के Basic Actions (जैसे सिर्फ उंगली हिलाना, जिसके सहारे हम बड़े काम करते हैं) को समझेंगे, और फिर देखेंगे कि Hans-Johann Glock और Julia Tanney कैसे इस mechanical picture को चुनौती देते हैं।',
      readingGuides: [
        {
          citation: 'Davidson, D. (2001) — Actions, Reasons, and Causes (pp. 3–19)',
          simpleTakeaway:
            'Imagine you have two good reasons to open the window—it’s stuffy, AND you want to see your neighbor—yet you actually opened it only to check on your neighbor. How do we tell the real reason you acted on from the spare excuse you didn’t use? Davidson argues there’s only one clear way: the real reason is the one that actually caused your action!',
          deepInsight:
            'Davidson overturns mid-century Wittgensteinian anti-causalism by arguing that a "primary reason" (a pro-attitude plus a means-end belief) both rationalizes an action—making it intelligible under a favorable description—and causally produces it. Without causal efficacy, mere rationalization cannot distinguish reasons an agent merely possessed from the actual reason *for which* she acted.',
          simpleTakeawayHi:
            'मान लीजिए आपके पास खिड़की खोलने की दो अच्छी वजहें हैं—कमरे में घुटन है और आप पड़ोसी को देखना चाहते हैं—लेकिन असल में आपने खिड़की सिर्फ पड़ोसी को देखने के लिए खोली। हम यह कैसे तय करेंगे कि आपने किस reason की वजह से काम किया और कौन-सा सिर्फ एक spare बहाना था? Davidson कहते हैं कि इसका एक ही साफ तरीका है: असली reason वही है जिसने सचमुच आपके action को cause किया!',
          deepInsightHi:
            'Davidson mid-century Wittgensteinian anti-causalism को पलटते हुए तर्क देते हैं कि एक Primary Reason (एक Pro-Attitude और एक means-end Belief का जोड़ा) किसी action को न सिर्फ intelligible बनाकर Rationalize करता है, बल्कि उसे causally पैदा भी करता है। बिना Causal Efficacy के, सिर्फ Rationalization यह फर्क नहीं कर सकता कि किसी agent के पास कौन-से reasons बस मौजूद थे और असल में किस reason की वजह से उसने वह काम किया।',
        },
        {
          citation: 'Danto, A. (1963) — What We Can Do (Journal of Philosophy, 60, pp. 435–445)',
          simpleTakeaway:
            'You turn on a light by flipping a switch, and you flip the switch by moving your finger—yet what do you do in order to move your finger? Nothing! You just move it. Arthur Danto calls moving your finger a "basic action": the simple starting blocks we perform directly without needing another action first, chaining outward into complex deeds.',
          deepInsight:
            'Danto introduces the structural distinction between "basic" and "non-basic" actions to halt an infinite instrumental regress in agency. While non-basic actions occur *by doing* something else along teleological or causal chains, basic actions are performed directly by the agent—raising sharp ontological questions about whether raising an arm and signaling a turn are two actions or one event.',
          simpleTakeawayHi:
            'आप स्विच दबाकर लाइट जलाते हैं, और उंगली हिलाकर स्विच दबाते हैं—लेकिन उंगली हिलाने के लिए आप पहले क्या करते हैं? कुछ नहीं, आप बस सीधे उंगली हिला देते हैं! Arthur Danto ऐसे सीधे किए जाने वाले कामों को Basic Actions कहते हैं, जो बिना किसी पहले वाले action के किए जाते हैं और आगे बड़े कामों की कड़ी शुरू करते हैं।',
          deepInsightHi:
            'Danto agency में infinite instrumental regress को रोकने के लिए Basic और Non-Basic Actions का बुनियादी फर्क सामने लाते हैं। जहाँ Non-Basic Actions किसी और चीज़ को करके (by doing something else) teleological या causal chain में होते हैं, वहीं Basic Actions agent सीधे perform करता है—जिससे यह गहरा सवाल उठता है कि हाथ उठाना और turn का signal देना दो अलग actions हैं या एक ही event।',
        },
        {
          citation: 'Glock, H.-J. (2014) — Reasons for Action (Nordic Wittgenstein Review, 3[1])',
          simpleTakeaway:
            'Davidson treated reasons like mental states inside your head ("I believe it’s raining") pushing your muscles. Hans-Johann Glock argues that isn’t how everyday reasons work at all! When someone asks why you grabbed an umbrella, you don’t point to a belief inside your brain; you point to the weather outside—"because it’s raining!" Reasons are facts that justify your choice, not inner billiard balls.',
          deepInsight:
            'Glock mounts a Neo-Wittgensteinian critique of Davidsonian psychologism and causalism, distinguishing motivating reasons as worldly facts (rather than mental states) from causal preconditions. Challenging Davidson’s "causal because" and the problem of "deviant causal chains" (where a reason triggers nervousness that accidentally causes the intended result), Glock insists rational explanation is irreducibly normative and teleological rather than mechanistic.',
          simpleTakeawayHi:
            'Davidson ने reasons को दिमाग के अंदर बैठी mental states (’मैं मानता हूँ कि बारिश हो रही है’) की तरह देखा जो हमारी मांसपेशियों को धक्का देती हैं। Hans-Johann Glock कहते हैं कि रोज़मर्रा के reasons ऐसे काम नहीं करते! जब कोई पूछता है कि आपने छाता क्यों उठाया, तो आप अपने दिमाग के अंदर के किसी belief की तरफ इशारा नहीं करते—आप बाहर के मौसम की तरफ इशारा करके कहते हैं, ’क्योंकि बारिश हो रही है!’',
          deepInsightHi:
            'Glock Davidsonian psychologism और causalism की Neo-Wittgensteinian आलोचना करते हुए motivating reasons को दुनिया के facts मानते हैं (न कि mental states), और उन्हें causal preconditions से अलग रखते हैं। वे Davidson के ’causal because’ और Deviant Causal Chains की समस्या को चुनौती देते हुए जोर देते हैं कि rational explanation मूल रूप से normative और teleological होती है, mechanical नहीं।',
        },
        {
          citation: 'Tanney, J. (1995) — Why Reasons May Not Be Causes (Mind & Language, 10[1/2], 103–126)',
          simpleTakeaway:
            'Imagine a nervous climber wants to drop his heavy rope-partner; that awful thought shakes him so badly he accidentally loosens his grip! Notice: his desire and belief caused the drop, yet he didn’t intentionally drop him—it was an accident! Julia Tanney uses tricky cases like this to argue that reason-giving explanations follow logical, rational patterns of sense-making, not inner mechanical causation.',
          deepInsight:
            'Tanney challenges Davidson’s master argument that only causation separates reasons an agent *acted on* from mere ex-post rationalizations. Highlighting "wayward" or deviant causal chains alongside holistic, normative constraints on rationalizing interpretation, she argues that citing a reason locates an action within an intelligible pattern of character, circumstance, and justification rather than isolating an antecedent mental trigger.',
          simpleTakeawayHi:
            'मान लीजिए पहाड़ चढ़ने वाला एक घबराया हुआ climber चाहता है कि रस्सी पर लटके अपने साथी का बोझ छोड़ दे; यही डरावना खयाल उसे इतना हिला देता है कि घबराहट में उसका हाथ फिसल जाता है और साथी गिर जाता है! ध्यान दीजिए: उसकी इच्छा और belief ने ही गिरने को cause किया, फिर भी उसने जानबूझकर नहीं छोड़ा—यह एक accident था! Julia Tanney ऐसे tricky उदाहरणों से दिखाती हैं कि reason-giving explanation किसी अंदरूनी धक्के से नहीं, बल्कि sense-making के rational pattern से चलती है।',
          deepInsightHi:
            'Tanney Davidson के इस मुख्य तर्क को चुनौती देती हैं कि सिर्फ causation ही असली acting-for-a-reason को बाद में गढ़े गए ex-post rationalization से अलग कर सकती है। वे Wayward या Deviant Causal Chains और rationalizing interpretation की holistic, normative शर्तों को दिखाकर तर्क देती हैं कि reason बताने का मतलब action को किसी अंदरूनी mental trigger से जोड़ना नहीं, बल्कि उसे character, हालात और justification के एक समझ आने वाले pattern में रखना है।',
        },
      ],
      concepts: [
        {
          id: 'dse60_u1_c1',
          name: 'Primary Reasons and Rationalization (Davidson)',
          tier: 'Basic',
          simpleBasicsHi:
            'Donald Davidson के अनुसार किसी action को intentional ठहराने (यानी Rationalize करने) के लिए एक Primary Reason चाहिए, जो दो चीज़ों से बनता है: पहला, एक Pro-Attitude (कोई चाहत, इच्छा, preference या moral conviction), और दूसरा, एक Belief कि मैं अभी जो कर रहा हूँ वह उसी तरह का काम है। जैसे अगर आप स्विच दबाकर लाइट जलाते हैं और अनजाने में बाहर खड़े चोर को भी अलर्ट कर देते हैं, तो movement एक ही है पर आपका Primary Reason सिर्फ लाइट जलाने को explain करता है, चोर को अलर्ट करने को नहीं।',
          simpleDeepHi:
            '‘Actions, Reasons, and Causes’ में Davidson reason-explanation के लिए दो ज़रूरी शर्तें रखते हैं: Condition C1 कहती है कि R तभी किसी action A (description d के तहत) का Primary Reason है जब उसमें प्रॉपर्टी वाला Pro-Attitude और Belief शामिल हो; Condition C2 जोड़ती है कि उस Primary Reason को सचमुच उस action को cause भी करना होगा। यही C2 बताता है कि एक ही physical event extensional रूप से एक होते हुए भी अलग-अलग intensional descriptions के तहत intentional या unintentional क्यों होता है।',
          layer1_whatIsIt:
            'According to Donald Davidson, an action is rationalized (explained as intentional) by a primary reason, which is a mental pair consisting of (a) a pro-attitude (a desire, want, urge, moral conviction, or preference) toward actions of a certain kind, and (b) a belief that the particular action being performed belongs to that kind.',
          layer2_whyItMattersAndAnalogy:
            'Imagine you flip a wall switch, turning on the lamp, illuminating the room, and unwittingly alerting a burglar waiting outside. Only one physical movement occurred, yet you intentionally turned on the light while unintentionally alerting the burglar. Primary reasons act like a spotlight selecting the exact description under which your movement makes sense to you—without requiring mysterious extra physical acts for each effect.',
          layer3_deepMechanism:
            'In “Actions, Reasons, and Causes” (2001, pp. 3–19), Davidson formulates two necessary conditions for reason-explanation: Condition C1 states that R is a primary reason why an agent performed action A under description d only if R consists of a pro-attitude toward actions with property F and a belief that A under description d has F. Condition C2 adds the crucial causal thesis: a primary reason for an action is its cause. Rationalization is therefore a species of causal explanation. Because one action bears multiple descriptions depending on its consequences, the belief-desire pair rationalizes A only under the description(s) known and favored by the agent.',
          layer4_dialecticalObjections:
            'Neo-Wittgensteinians (such as A. I. Melden) objected via the Logical Connection Argument: Hume showed that causes and effects must be logically distinct (“separate existences”), whereas a desire (wanting to turn on the light) and its action (turning on the light) are conceptually linked—hence reasons cannot be causes. Davidson’s decisive reply separates ontology from semantics: causal relations hold extensionally between concrete events regardless of how we describe them, whereas logical/analytic relations hold between descriptions or propositions. Calling an event “the cause of B” creates a logical link to B in language, yet the event itself genuinely caused B.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Students often write that Davidson demands a strict psychological “covering law” linking beliefs/desires directly to bodily movements. In fact, Davidson argues that singular causal statements (“R caused A”) entail only that there exists SOME strict law under SOME (typically physical/neurophysiological) description—anticipating his anomalous monism. Psychological generalizations remain rough and irreducibly normative.',
          primarySource: 'Davidson, D. (2001). Actions, reasons and causes. In Essays on actions and events (pp. 3–19).',
          recallAnchor: 'Primary Reason = Pro-Attitude + Belief (C1) + Causal Efficacy (C2); extensional events vs. intensional descriptions.'
        },
        {
          id: 'dse60_u1_c2',
          name: 'Basic Actions and Teleological Chains (Danto)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Arthur Danto Non-Basic Actions (जिन्हें हम किसी दूसरे काम के ज़रिए करते हैं, जैसे स्विच दबाकर लाइट जलाना) और Basic Actions (जिन्हें हम बिना किसी पहले वाले action के सीधे करते हैं, जैसे उंगली हिलाना) में फर्क करते हैं। इसे dominoes की कतार की तरह समझिए: पाँचवाँ domino चौथे से और चौथा तीसरे से गिरता है, लेकिन अगर हर काम के लिए उससे पहले एक और काम करना ज़रूरी हो तो कुछ भी कभी शुरू ही नहीं हो पाएगा—इसलिए Basic Actions वह पहला सीधा कदम हैं।',
          simpleDeepHi:
            '‘What We Can Do’ (1963) में Danto दिखाते हैं कि अगर agent हर action B को किसी अलग पहले वाले action A के ज़रिए (जहाँ A ≠ B) करे, तो infinite regress खड़ा हो जाएगा। इसी वजह से Basic Actions के पीछे कोई अलग अंदरूनी mental ‘volition’ भी एक पहले वाले action के रूप में नहीं हो सकती, वरना उसे करने के लिए एक और volition चाहिए होगी।',
          layer1_whatIsIt:
            'Arthur Danto distinguishes between non-basic (mediated) actions—things we do BY doing something else (such as turning on a light by flipping a switch)—and basic actions—things we do directly without performing any prior action as a means (such as raising our arm or moving a finger).',
          layer2_whyItMattersAndAnalogy:
            'Think of a row of dominoes: you knock down the fifth domino by knocking down the fourth, and the fourth by the third, and so on. If you always had to knock down an earlier domino to knock down any domino, no domino could ever fall. Basic actions are the first dominoes of human agency: the direct bodily capacities through which we intervene in the world.',
          layer3_deepMechanism:
            'In “What We Can Do” (Journal of Philosophy 60, 1963, pp. 435–445), Danto formalizes the structure of mediated action: an agent performs B by performing A (where A ≠ B and A causally contributes to B). If every action required a distinct antecedent action as its means, an infinite regress would make any action impossible to initiate. Therefore, if an agent performs any mediated action at all, there must be a finite set of basic actions—actions performed directly, not by performing any other action. Crucially, Danto rejects the claim that an inner “volition” or “act of willing” is a yet more basic mental action causing bodily movement, because that would merely push the regress inward.',
          layer4_dialecticalObjections:
            'Critics ask whether “moving one’s finger” is genuinely basic if neurophysiology reveals muscle contractions and neural firings, or whether an agent performs a basic action by “trying” (or willing). Danto replies that neural firings and muscle contractions are causal sub-personal happenings inside the body, not actions the agent PERFORMS as means; one does not contract one’s biceps IN ORDER to raise one’s arm in ordinary agency. Conversely, Davidson treats “primitive actions” (mere movements of the body) as the single core event from which all further causal consequences radiate.',
          layer5_expertFrontierAndTrap:
            'Subtle Trap: Do not equate “basic action” with “effortless” or “simple” in everyday difficulty. Playing a subtle violin vibrato may be difficult, yet for a trained violinist it can function as a basic repertoire act (not done by performing separate deliberate sub-actions). Basicness is structural—defined by the absence of an instrumental “by-relation” to a distinct prior action—not by physical simplicity.',
          primarySource: 'Danto, A. (1963). What we can do. Journal of Philosophy, 60, 435–445.',
          recallAnchor: 'No mediated “doing B by doing A” without unmediated basic actions; volitions cannot be prior mental acts without regress.'
        },
        {
          id: 'dse60_u1_c3',
          name: 'The Causal “Because”, Deviant Chains, and Anti-Causalist Critiques (Tanney & Glock)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Davidson का सबसे बड़ा सवाल यह है: मान लीजिए आपके पास कोई काम करने की वजह भी है और आप वह काम करते भी हैं, फिर भी आपने वह काम उस वजह से नहीं किया—तो फर्क कैसे पता चलेगा? Anti-causalists Julia Tanney और H.-J. Glock जवाब देते हैं कि Davidson का causal मॉडल यहाँ फेल हो जाता है, क्योंकि कई बार हमारे belief और desire घबराहट पैदा करके गलती से वही नतीजा ले आते हैं (जैसे nervous climber का रस्सी छोड़ देना), जिसे कोई भी intentional action नहीं कहेगा।',
          simpleDeepHi:
            'Julia Tanney (1995) Davidson के इस inference पर सवाल उठाती हैं कि ‘केवल reason होना’ और ‘reason के कारण काम करना’ के बीच का ‘because’ सिर्फ efficient causation ही हो सकता है; वे इसे holistic rational pattern मानती हैं। वहीं H.-J. Glock (2014) Davidson के मानसिक-अवस्था वाले causalism को खारिज करते हैं और कहते हैं कि motivating reasons दिमाग की अंदरूनी चीज़ें नहीं बल्कि दुनिया के normative facts होते हैं।',
          layer1_whatIsIt:
            'Davidson’s sharpest weapon is the “because” challenge: you can HAVE a good reason for acting and still perform the act, yet NOT act FOR that reason—so what makes the reason the actual operative reason? Anti-causalists Julia Tanney and H.-J. Glock argue that Davidson’s causal answer fails, both because causalism falls prey to deviant causal chains and because reasons are normative considerations rather than mechanical pushes.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a mountain climber wants to lose weight on his rope and knows that letting go of his partner will save him; the sheer horror of realizing this makes him so nervous that his hands tremble and he accidentally drops the rope. He had the exact belief and desire, AND they caused his fingers to open—yet he did NOT intentionally drop his partner! Causal connection alone cannot capture acting FOR a reason.',
          layer3_deepMechanism:
            'Julia Tanney (“Why Reasons May Not Be Causes”, Mind & Language 10, 1995, pp. 103–126) scrutinizes Davidson’s inference from “not merely having a reason, but acting because of it” to “reasons are efficient causes.” She argues that the “because” of rational explanation situates an action within an intelligible, normative pattern of reasons rather than naming an inner Humean causal mechanism between discrete mental states and bodily movements. H.-J. Glock (“Reasons for Action”, Nordic Wittgenstein Review 3(1), 2014) reinforces this neo-Wittgensteinian stance: reasons (facts or considerations that count in favor of acting, or that the agent cites in justification) belong to a normative space of deliberation and accountability, whereas causes belong to empirical-nomological explanation. Attempting to bridge deviant causal chains by specifying “caused in the right way” smuggles rationality back into the definition.',
          layer4_dialecticalObjections:
            'Causalists respond to Tanney and Glock by asking: if an agent holds two different reasons R1 and R2 that BOTH rationalize her action A equally well (e.g., donating to charity both to help the poor and to win social prestige), what fact about the world makes it true that she acted for R1 rather than R2? Without an ontological difference in causal history or counterfactual causal dependence, anti-causalism risks making “acting for R1” indistinguishable from post-hoc storytelling. Non-causalists counter that counterfactual/teleological and practical-reasoning commitments explain this asymmetry without turning beliefs into billiard-ball causes.',
          layer5_expertFrontierAndTrap:
            'Expert Distinction: Notice the two different meanings of “reason” in Glock (2014) vs. Davidson (2001). Davidson treats “reasons” psychologistically as mental states (belief-desire pairs inside the agent) so they can serve as event-causes. Glock and Tanney stress objective/normative reasons (facts in the world that justify or motivate) and practices of rationalizing—if a reason is a fact (e.g., “that the bridge is icy”), a fact is not an event in time that physically pushes muscles.',
          primarySource: 'Tanney, J. (1995). Why reasons may not be causes. Mind & Language, 10(1/2), 103–126; Glock, H. J. (2014). Reasons for action. Nordic Wittgenstein Review, 3(1).',
          recallAnchor: 'Davidson’s “because” vs. Davidson’s nervous climber (deviant chain); Glock’s normative facts vs. Davidson’s mental-state causes.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse60_u1_a1',
          title: 'Davidson’s “Because” Argument for Reasons as Causes',
          proponent: 'Donald Davidson',
          sourceWork: 'Actions, Reasons, and Causes (2001, pp. 9–12)',
          premises: [
            'P1: An agent S can possess a primary reason R (a belief-desire pair) that fully rationalizes action A, perform A, and yet NOT perform A because of R (e.g., S acts out of another reason R* or involuntarily).',
            'P2: Purely non-causal rationalization accounts specify only the logical/normative fit between R and A, which holds equally whether S acted because of R or merely had R while doing A.',
            'P3: The only explanatory relation strong enough to distinguish “having R and doing A” from “doing A because of R” is a causal relation in which R (or its onset/salience) brings about A.'
          ],
          bridgeRule: 'Inference to the Best Explanation + Necessity of Causal Efficacy for Explanatory “Because”',
          conclusion: '⊢ A primary reason that explains why an agent acted must also be a cause of the action (Condition C2).',
          classicObjection:
            'Tanney (1995) and Glock (2014) object via deviant causal chains: even when R causes A, A is still not an intentional action done for R if the causal path bypasses rational control (as in Davidson’s nervous climber). Moreover, the “because” can mark teleological or normative-commitment relevance rather than efficient causation.',
          counterReply:
            'Davidson concedes that deviant causal chains prevent defining “intentional action” purely in non-intentional causal terms (“caused in the right way”), yet maintains that causation remains a NECESSARY condition: even if causation is insufficient by itself, no genuine reason-explanation succeeds where R is causally inert.',
          simpleSummaryHi:
            'Davidson का ’Because’ argument कहता है कि किसी agent के पास एक primary reason (belief + desire) होना और action A करना काफी नहीं है—यह तभी समझ आता है कि उसने A उसी reason के कारण किया, जब वह reason उस action का cause (Condition C2) भी हो। Tanney (1995) और Glock (2014) deviant causal chains का objection उठाते हैं कि कई बार reason से अजीब तरीके से action हो जाए तो वह intentional नहीं होता। Davidson मान लेते हैं कि ’caused in the right way’ को पूरी तरह non-intentional शब्दों में परिभाषित करना मुश्किल है, फिर भी causation जरूरी है।',
        },
        {
          id: 'dse60_u1_a2',
          title: 'Danto’s Regress Argument for Basic Actions',
          proponent: 'Arthur Danto',
          sourceWork: 'What We Can Do (Journal of Philosophy 60, 1963)',
          premises: [
            'P1: Whenever an agent performs a non-basic (mediated) action B, there is some distinct action A such that the agent performs B by performing A.',
            'P2: An agent cannot perform an infinite sequence of distinct instrumental actions prior to completing B.',
            'P3: If every action performed by an agent were non-basic (mediated by a prior distinct action), every action would require an infinite chain of prior actions and no action could ever occur.'
          ],
          bridgeRule: 'Modus Tollens against Universal Mediation + Finitude of Agential Execution',
          conclusion: '⊢ If agents perform any actions at all, there must be basic actions—actions performed directly, not by performing any other action.',
          classicObjection:
            'Volitionalists object that even raising an arm is done “by willing” or “by trying,” making an internal mental volition the true basic action.',
          counterReply:
            'Danto replies that if “willing” were itself a distinct action, we could ask how one performs the action of willing (by willing to will?), regenerating the very regress basic actions were introduced to halt. Willing or trying cannot be a separate antecedent action.',
          simpleSummaryHi:
            'Danto का argument कहता है कि अगर हर non-basic (mediated) action B किसी दूसरे action A के जरिए किया जाता है, तो finite agent के लिए यह सिलसिला अनंत (infinite regress) तक नहीं जा सकता। इसलिए अगर हम कोई भी action करते हैं, तो कुछ basic actions (जैसे हाथ उठाना) सीधे बिना किसी दूसरे action के होने ही चाहिए। Volitionalists कहते हैं कि हाथ उठाना भी ’willing’ से होता है, पर Danto जवाब देते हैं कि अगर ’willing’ भी अलग action है तो फिर ’willing to will’ का नया regress शुरू हो जाएगा।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Primary Reason',
          tradition: 'Analytic Philosophy of Action (Davidson)',
          literalMeaning: 'The principal explanatory ground of an intentional deed.',
          technicalMeaning:
            'A composite mental state consisting of an agent’s pro-attitude toward actions of a certain type and a belief that the token action performed belongs to that type; it both rationalizes and causes the action.',
          simpleMeaningHi:
            'Primary Reason वह मानसिक जोड़ी है जिसमें किसी काम के लिए pro-attitude (इच्छा/लगाव) और यह belief शामिल होता है कि यही काम उस तरह का है; Davidson के हिसाब से यह action को rationalize भी करता है और उसका cause भी बनता है (सिर्फ non-causal justification से अलग)।',
          contrastTerm: 'Mere Accompanying Reason / Non-Causal Justification',
          sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 3–5'
        },
        {
          term: 'Rationalization',
          tradition: 'Analytic Philosophy of Action (Davidson)',
          literalMeaning: 'Rendering an action intelligible by citing reasons.',
          technicalMeaning:
            'Not pejorative self-deception, but the positive explanatory mode that exhibits an action as reasonable from the agent’s own point of view under a specific description; for Davidson, rationalization is a species of causal explanation.',
          simpleMeaningHi:
            'Rationalization का मतलब बहाना बनाना नहीं, बल्कि agent के नजरिए से उसके action को सही और समझ में आने लायक दिखाना है; Davidson इसे causal explanation का ही एक रूप मानते हैं, न कि सिर्फ mechanical नियम।',
          contrastTerm: 'Bare Nomological / Mechanical Explanation',
          sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 3, 9'
        },
        {
          term: 'Basic Action',
          tradition: 'Analytic Action Theory (Danto)',
          literalMeaning: 'An unmediated foundational deed.',
          technicalMeaning:
            'An action an agent performs directly, not by performing any other distinct action (e.g., raising one’s arm, as opposed to signaling a taxi by raising one’s arm).',
          simpleMeaningHi:
            'Basic Action वह सीधा काम है जिसे agent बिना किसी दूसरे action के जरिए करता है—जैसे अपना हाथ उठाना; जबकि हाथ उठाकर taxi रोकना एक non-basic (mediated) action है।',
          contrastTerm: 'Non-Basic / Mediated Action',
          sourceAnchor: 'Danto (1963), What We Can Do, Journal of Philosophy 60'
        },
        {
          term: 'Deviant Causal Chain',
          tradition: 'Post-Davidsonian Action Theory (Davidson / Tanney)',
          literalMeaning: 'A wayward causal route linking reason to bodily movement.',
          technicalMeaning:
            'A counterexample in which an agent has a primary reason (belief + desire) that genuinely causes the intended bodily outcome, yet via a freakish or accidental causal pathway (e.g., nervousness) so that the outcome is NOT an intentional action.',
          simpleMeaningHi:
            'Deviant Causal Chain ऐसा अजीब counterexample है जहाँ agent के पास सही primary reason होता है और उसी से bodily movement भी होती है, लेकिन किसी घबराहट या हादसे के टेढ़े रास्ते से—जिससे वह असली intentional action नहीं कहलाता।',
          contrastTerm: 'Non-Deviant / Rational Agential Guidance',
          sourceAnchor: 'Tanney (1995), Why Reasons May Not Be Causes'
        }
      ]
    },
    {
      unitNumber: 2,
      unitTitle: 'Wittgenstein’s Non-Causal Approach to Actions',
      whatThisUnitCovers:
        'Explores Ludwig Wittgenstein’s grammatical dissolution of mentalistic causalism across Philosophical Investigations (§§611–628 on Will, §§629–660 on Intending, §§571–594 & Part II on Beliefs), Cause and Effect: An Intuitive Awareness (1976), and On the Freedom of Will (1993), supported by Michael Scott (1996) and Claudine Verheggen (2017, Ch. 1).',
      simpleIntro:
        'Take away the physical motion of your arm rising—what magic extra ingredient is left over that makes "I raised my arm" an action? Earlier philosophers said: "A silent inner push called an act of will!" Ludwig Wittgenstein tests that idea and blows it apart: if willing were a separate little action inside your head, wouldn’t you have to "will" your willing too? Unit 2 explores Wittgenstein’s non-causal approach across his later notebooks and essays by Michael Scott and Claudine Verheggen—showing that intention, belief, and will aren’t ghostly inner engines, but ways our actions fit into shared human life.',
      simpleIntroHi:
        'अगर आपके हाथ के ऊपर उठने के physical fact में से हाथ उठने की movement को घटा दिया जाए, तो पीछे कौन-सी जादुई चीज़ बचती है जो कहती है ’मैंने अपना हाथ उठाया’? पुराने दार्शनिक कहते थे कि दिमाग के अंदर एक चुपचाप धक्का देने वाला Act of Will होता है! Ludwig Wittgenstein इस विचार को पूरी तरह तोड़ देते हैं: अगर चाहना या will करना दिमाग का एक अलग छोटा action होता, तो क्या आपको उस will को भी will करना पड़ता? इस unit में Wittgenstein के later notebooks, Michael Scott और Claudine Verheggen की मदद से आप देखेंगे कि intention, belief और will कोई भुतहा अंदरूनी इंजन नहीं, बल्कि हमारी साझा इंसानी ज़िंदगी और भाषा के तरीकों का हिस्सा हैं।',
      readingGuides: [
        {
          citation: 'Wittgenstein, L. (1991) — Philosophical Investigations (§§571–594, 611–660; II, pp. 193–229)',
          simpleTakeaway:
            'Wittgenstein asks a famous question: "What is left over if I subtract the fact that my arm goes up from the fact that I raise my arm?" People expect a hidden inner zap called "willing"! Yet try "willing" your paralyzed arm or noticing a separate click inside your mind—there isn’t one. Likewise, saying "I intend to leave" isn’t reporting a secret inner crystal ball; it’s making a real commitment in life.',
          deepInsight:
            'Across PI §§611–660 and §§571–594, Wittgenstein dismantles volitionalism—the myth of inner "acts of will" bridging mental desire and bodily motion—via his "subtraction question." Reconceptualizing intention and belief not as inner causal states or objects of introspection, he highlights non-observational avowals ("I know what I am doing without looking") grounded in mastery of normative linguistic practices.',
          simpleTakeawayHi:
            'Wittgenstein एक मशहूर सवाल पूछते हैं: ’अगर मैं इस बात में से कि मेरा हाथ ऊपर उठता है, यह घटा दूँ कि मैंने अपना हाथ उठाया, तो क्या बचता है?’ लोग सोचते हैं अंदर एक secret बिजली का झटका या ’willing’ बचेगी, लेकिन लकवा मार जाने पर सिर्फ ’will’ करके देखिए—कोई अलग अंदरूनी बटन नहीं मिलता! इसी तरह ’मेरा जाने का इरादा है’ कहना किसी अंदरूनी क्रिस्टल बॉल को देखना नहीं, बल्कि ज़िंदगी में एक पक्का commitment करना है।',
          deepInsightHi:
            'Philosophical Investigations (§§571–594, 611–660) में Wittgenstein अपने Subtraction Question के ज़रिए Volitionalism—यानी इच्छा और शरीर की गति के बीच पुल बनाने वाले अंदरूनी ’acts of will’ के मिथक—को ध्वस्त करते हैं। वे intention और belief को अंदरूनी causal states के बजाय normative linguistic practices में टिके हुए Non-Observational Avowals (’बिना देखे जानना कि मैं क्या कर रहा हूँ’) के रूप में पेश करते हैं।',
        },
        {
          citation: 'Wittgenstein, L. (1976) — Cause and Effect: An Intuitive Awareness [Context]',
          simpleTakeaway:
            'How do you learn what a "cause" is as a child—by staring at billiard balls colliding, or by directly pulling a toy and feeling what happens? Wittgenstein’s late notes on "Cause and Effect" explore our immediate, instinctive reactions to the world—before we ever turn them into abstract scientific theories.',
          deepInsight:
            'In his 1937–38 manuscripts published as "Cause and Effect: Intuitive Awareness," Wittgenstein investigates the primitive, pre-inferential roots of causal language-games—distinguishing immediate behavioral reactivity (like recoiling from a flame) from hypothetical causal reasoning.',
          simpleTakeawayHi:
            'एक बच्चा ’cause’ का मतलब कैसे सीखता है—क्या बैठकर बिलियर्ड बॉल्स के टकराने का हिसाब लगाकर, या सीधे खिलौना खींचकर और असर महसूस करके? Wittgenstein के 1937–38 के नोट्स ’Cause and Effect: An Intuitive Awareness’ बताते हैं कि हमारी causal समझ किसी ठंडी वैज्ञानिक थ्योरी से पहले हमारी फौरन होने वाली सहज प्रतिक्रियाओं से जन्म लेती है।',
          deepInsightHi:
            'अपने 1937–38 के manuscripts में Wittgenstein causal language-games की आदिम, pre-inferential जड़ों की जांच करते हैं। वे आँच से हाथ पीछे खींच लेने जैसी तुरंत behavioral reactivity और बाद में बनने वाली hypothetical causal reasoning के बीच साफ रेखा खींचते हैं।',
        },
        {
          citation: 'Wittgenstein, L. (1976) — Cause and Effect: An Intuitive Awareness (Philosophia, 6, pp. 409–425)',
          simpleTakeaway:
            'Wittgenstein flips David Hume’s famous claim that we never directly experience causation and just guess from habit. On the contrary, we instinctively react right toward the source of pain or pull a string to ring a bell—yet knowing why we jumped isn’t guessing an inner science experiment! Keeping "reasons" and "causes" separate clears up deep confusions about human action.',
          deepInsight:
            'Wittgenstein argues against Russell and Hume that our concept of cause grows out of primitive "language-games" of bodily intervention and tracking, not detached statistical observation. Crucially, contrasting causal investigation (which remains perpetually revisable by experiment) with immediate reason-avowal (where no inner hypothesis is tested) underscores why reasons and causes obey distinct grammatical rules.',
          simpleTakeawayHi:
            'David Hume ने कहा था कि हम कभी causation को सीधे महसूस नहीं करते, बस आदत से अंदाज़ा लगाते हैं। Wittgenstein इस बात को पलटते हुए कहते हैं कि हम दर्द की जगह पर फौरन हाथ ले जाते हैं या रस्सी खींचकर घंटी बजाते हैं—यह कोई अंदाज़ा नहीं है! लेकिन यह जानना कि हम क्यों उछले, अपने अंदर कोई science experiment चलाना नहीं है; इसलिए Reasons और Causes को अलग रखना ज़रूरी है।',
          deepInsightHi:
            'Wittgenstein Russell और Hume के खिलाफ तर्क देते हैं कि cause का concept दूर खड़े statistical observation से नहीं बल्कि bodily intervention और tracking के primitive Language-Games से निकलता है। साथ ही, वे बार-बार experiment से बदल सकने वाली causal जांच और सीधे Reason-Avowal (जहाँ कोई अंदरूनी hypothesis टेस्ट नहीं होती) के बीच का grammatical फर्क साफ करते हैं।',
        },
        {
          citation: 'Wittgenstein, L. (1993) — On the Freedom of Will (1912–31) [Edition Intro]',
          simpleTakeaway:
            'Why do people feel trapped between two scary ideas: either brain chemistry forces every choice like dominoes, or magic free will breaks the laws of nature? In his notes collected in Philosophical Occasions, Wittgenstein suggests that whole dilemma comes from mixing up scientific prediction with personal responsibility.',
          deepInsight:
            'Drawn from lectures and manuscripts edited by Klagge and Nordmann, these remarks bring Wittgenstein’s early-to-middle grammatical therapy to bear on the classical determinism–libertarianism impasse over human agency.',
          simpleTakeawayHi:
            'अक्सर लोग दो डरावने विचारों के बीच फँस जाते हैं: या तो दिमाग के केमिकल हमारे हर फैसले को dominoes की तरह मजबूर करते हैं, या फिर जादुई Free Will प्रकृति के नियमों को तोड़ती है। Philosophical Occasions के इन नोट्स में Wittgenstein दिखाते हैं कि यह पूरी उलझन scientific prediction और personal responsibility को आपस में मिला देने से पैदा होती है।',
          deepInsightHi:
            'Klagge और Nordmann द्वारा संपादित इन lectures और manuscripts में Wittgenstein अपने early-to-middle काल की grammatical therapy को Determinism बनाम Libertarianism के क्लासिकल विवाद पर लागू करते हैं, ताकि agency से जुड़ी उलझन को सुलझाया जा सके।',
        },
        {
          citation: 'Wittgenstein, L. (1993) — On the Freedom of Will (Philosophical Occasions)',
          simpleTakeaway:
            'Suppose a scientist predicts what ice cream you’ll pick based on your brain—does that mean someone forced you? Wittgenstein argues "determined" doesn’t mean "pushed against your will"! Calling an action "free" marks everyday responsibility—no one twisted your arm—not some spooky miracle outside physics. When we stop confusing physical laws with human coercion, the panic over free will melts away.',
          deepInsight:
            'Wittgenstein dissolves the free-will dilemma by showing that causal regularity in nature does not entail compulsion or fatalism: "determined" in physics describes lawful predictability, whereas "unfree" in ethics describes external coercion or pathological incapacity. Neither determinism nor indeterminism undermines ordinary practices of blaming, choosing, and giving reasons.',
          simpleTakeawayHi:
            'मान लीजिए कोई वैज्ञानिक आपके दिमाग को पढ़कर पहले ही बता देता है कि आप कौन-सी आइसक्रीम चुनेंगे—क्या इसका मतलब यह है कि किसी ने आपके साथ ज़बरदस्ती की? Wittgenstein समझाते हैं कि ’determined’ होने का मतलब ’मजबूर होना’ नहीं है! किसी काम को ’free’ कहने का रोज़मर्रा में मतलब यही है कि किसी ने आपका हाथ नहीं मरोड़ा—न कि भौतिक नियमों से बाहर कोई चमत्कार हुआ।',
          deepInsightHi:
            'Wittgenstein Free Will की दुविधा को यह दिखाकर खत्म करते हैं कि प्रकृति में causal regularity का मतलब compulsion या fatalism नहीं होता: physics में ’determined’ का अर्थ नियमबद्ध पूर्वानुमेयता है, जबकि ethics में ’unfree’ का अर्थ बाहरी दबाव या मानसिक अक्षमता है। इसलिए न determinism और न ही indeterminism हमारी blame, choice और reason-giving की प्रथाओं को खतरे में डालता है।',
        },
        {
          citation: 'Scott, M. (1996) — Wittgenstein’s Philosophy of Action (Philosophical Quarterly, 46[184])',
          simpleTakeaway:
            'Many modern philosophers think Wittgenstein had nothing positive to say about action—only grumpy warnings against "acts of will." Michael Scott shows that’s unfair! By pulling together Wittgenstein’s scattered notes on intention, trying, and kinesthetic feeling, Scott reveals a clear, positive picture: acting isn’t pulling invisible internal levers; it’s knowing your way around the world directly.',
          deepInsight:
            'Scott reconstructs a systematic Wittgensteinian philosophy of action from PI §§611–660, refuting causal-volitionalist misreadings. Showing how Wittgenstein separates physical bodily feelings from the grammar of agency, intention, and trying, Scott clarifies why first-person authority over one’s actions rests on expressive non-observational criteria rather than privileged inner scanning of mental causes.',
          simpleTakeawayHi:
            'कई आधुनिक दार्शनिक समझते हैं कि Wittgenstein के पास action पर कोई ठोस बात नहीं थी, बस ’acts of will’ पर गुस्से भरे सवाल थे। Michael Scott साबित करते हैं कि यह गलतफहमी है! Wittgenstein के intention, trying और शारीरिक एहसास पर बिखरे नोट्स को जोड़कर Scott एक साफ तस्वीर दिखाते हैं: काम करना अंदरूनी लीवर खींचना नहीं, बल्कि दुनिया में अपनी राह खुद जानना है।',
          deepInsightHi:
            'Scott PI §§611–660 से Wittgenstein की एक व्यवस्थित Philosophy of Action तैयार करते हैं और causal-volitionalist गलत व्याख्याओं का खंडन करते हैं। वे दिखाते हैं कि Wittgenstein शारीरिक kinesthetic feelings को agency, intention और trying के grammar से अलग करके यह समझाते हैं कि अपने कामों पर हमारा first-person अधिकार अंदरूनी मानसिक कारणों की जासूसी से नहीं, बल्कि expressive non-observational criteria से आता है।',
        },
        {
          citation: 'Verheggen, C. (Ed.) (2017) — Wittgenstein and Davidson on Language, Thought, and Action (Ch. 1)',
          simpleTakeaway:
            'At first glance, Davidson ("reasons are causes!") and Wittgenstein ("reasons are not causes!") look like polar opposites. This opening chapter puts the two giants side by side, showing they actually agree on huge basics—like rejecting ghostly private minds—even while sparring sharply over whether human actions fit inside the same causal web as falling rocks.',
          deepInsight:
            'Examining the dialogue between Wittgenstein and Davidson on agency and meaning, this chapter maps their shared rejection of Cartesian privacy alongside their decisive fracture over causalism: whether Davidson’s anomalous monism successfully reconciles normative rationalization with physical causation, or whether Wittgenstein rightly insists on a fundamental grammatical divide between causal explanation and rational agency.',
          simpleTakeawayHi:
            'पहली नज़र में Davidson (’reasons कारण होते हैं!’) और Wittgenstein (’reasons कारण नहीं होते!’) बिल्कुल उल्टे लगते हैं। यह chapter दोनों दिग्गजों को आमने-सामने रखकर दिखाता है कि दोनों दिमाग को कोई बंद प्राइवेट दुनिया मानने से इनकार करने में एक साथ हैं, भले ही इस बात पर उनकी तीखी बहस हो कि इंसानी काम पत्थर गिरने जैसे causal जाल में फिट होते हैं या नहीं।',
          deepInsightHi:
            'यह अध्ययन agency और meaning पर Wittgenstein और Davidson के संवाद को सामने रखता है, जहाँ दोनों Cartesian privacy को तो खारिज करते हैं, पर causalism पर अलग हो जाते हैं: सवाल यह है कि क्या Davidson का Anomalous Monism normative rationalization और physical causation का मेल करा पाता है, या Wittgenstein का कारण और तर्क के बीच grammatical विभाजन ही सही है।',
        },
      ],
      concepts: [
        {
          id: 'dse60_u2_c1',
          name: 'Critique of Volitionalism and the Subtraction Question (PI §§611–628)',
          tier: 'Basic',
          simpleBasicsHi:
            'Philosophical Investigations §§611–628 में Wittgenstein उस पुरानी सोच पर हमला करते हैं कि कोई भी voluntary action दरअसल शरीर की हलचल के साथ जुड़ा एक अंदरूनी mental ’act of will’ या खास तरह के खिंचाव का एहसास है। वे पूछते हैं कि अगर आप भारी कप उठाएँ बनाम डॉक्टर के टेस्ट में आपका हाथ अपने-आप उछले, तो क्या दोनों के बीच फर्क कोई भुतहा अंदरूनी बटन दबाना है? असल में नहीं।',
          simpleDeepHi:
            'Wittgenstein का दो-तरफ़ा grammatical तर्क यह है: अगर ’willing’ कोई अलग अंदरूनी घटना है जो हाथ को उठाती है, तो या तो वह खुद ’अपने-आप आ जाती है’ (जिससे वह voluntary नहीं रहती), या फिर उसे भी अलग से will करना पड़ेगा—जिससे infinite regress शुरू होगा। इसलिए PI §621 के Subtraction Question के ज़रिए वे दिखाते हैं कि willing कोई अलग अंदरूनी कारण नहीं, बल्कि PI §615 के मुताबिक खुद action ही है।',
          layer1_whatIsIt:
            'In Philosophical Investigations §§611–628, Wittgenstein attacks the traditional picture that a voluntary action consists of an ordinary bodily movement caused by an inner mental event called an “act of will” or a special kinaesthetic feeling of effort.',
          layer2_whyItMattersAndAnalogy:
            'William James thought voluntary arm-raising differed from a reflex jerk by a subtle inner “feeling of innervation” or mental push. Wittgenstein asks you to picture lifting a heavy cup versus watching your arm jerk in a medical test: is there really a ghostly inner button you press inside your skull first? If you had to push a mental button to move your arm, what would push your finger to press the mental button?',
          layer3_deepMechanism:
            'Wittgenstein unfolds a two-pronged grammatical critique: First (PI §§611–615), if “willing” were an inner experience or an antecedent act that happens to bring about bodily movement, then either willing itself just “comes when it comes” (making it passive, not voluntary!) or else we need a prior willing to bring about the willing (an infinite regress). Hence PI §615: “Willing, if it is not to be a sort of wishing, must be the action itself. It cannot be allowed to stop anywhere short of the action.” Second (PI §621), he poses his famous Subtraction Question: “When ‘I raise my arm’, my arm goes up. And the problem arises: what is left over if I subtract the fact that my arm goes up from the fact that I raise my arm?” The temptation is to hunt for an inner remainder (a sensation, effort, or volition). Wittgenstein’s answer is diagnostic: nothing ghostly is “left over” inside the mind as a hidden trigger; what differentiates voluntary action from mere rising lies in the surrounding circumstances, non-surprise, responsiveness to orders/reasons, and mastery of action-practices (PI §§627–628).',
          layer4_dialecticalObjections:
            'A mentalist or neuro-causalist objects: “Surely there must be a conscious trying or motor intention inside me that distinguishes voluntary raising from electrical stimulation of my motor cortex!” Wittgenstein (and Scott 1996) replies that in genuine cases of paralysis or resistance where one “tries” and fails, trying is indeed manifest—but in normal fluent action (talking, walking, raising an arm), there is no extra inner episode of “trying” sandwiched before every word or step. Furthermore, voluntary action is marked negatively by the ABSENCE of observation and surprise, not positively by a private mental buzz.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Never claim Wittgenstein says “I raise my arm” simply means “my arm goes up” (crude behaviorism!). Wittgenstein explicitly rejects equating the two; he denies only that the difference between them is a private, occult mental cause or kinaesthetic sensation. The difference is grammatical and contextual (criteria, surroundings, absence of surprise/observation).',
          primarySource: 'Wittgenstein, L. (1991). Philosophical Investigations, §§611–628.',
          recallAnchor: 'PI §621 Subtraction Question; PI §615 “willing must be the action itself”; non-behaviourist rejection of inner volitions.'
        },
        {
          id: 'dse60_u2_c2',
          name: 'Intention, Belief, and Non-Observational Avowal (PI §§571–594, 629–660)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Wittgenstein कहते हैं कि इरादा (intention) या विश्वास (belief) दिमाग के अंदर टंगी कोई तस्वीर या अंदरूनी मशीन नहीं हैं जो व्यवहार को धक्का दें। जब आप कहते हैं ’मेरा जाने का इरादा है’ या ’मुझे लगता है बारिश हो रही है’, तो आप अपने दिमाग के अंदर झाँककर कोई रिपोर्ट नहीं दे रहे, बल्कि सीधे अपनी बात जाहिर (Non-Observational Avowal) कर रहे हैं—ठीक जैसे शतरंज के नियमों और बोर्ड के बिना आप सिर्फ दिमाग में कोई चिंगारी महसूस करके ’शतरंज खेलने का इरादा’ नहीं कर सकते।',
          simpleDeepHi:
            'PI §§571–594 और §§629–660 में Wittgenstein दिखाते हैं कि कोई पल भर का अंदरूनी snapshot या खास feeling ’मैं X कहने वाला था’ को सच नहीं बनाती; बल्कि intention अपने हालात, और इंसानी customs व institutions में जड़ी होती है। यही कारण है कि बिल्ली का चिड़िया पर झपटना एक प्राकृतिक expression है और first-person avowals में Moore’s Paradox जैसी खास asymmetry दिखती है।',
          layer1_whatIsIt:
            'Wittgenstein argues that intending and believing are neither hidden inner pictures nor inner physiological mechanisms that cause behavior. First-person expressions like “I intend to leave” or “I believe it is raining” are immediate avowals rooted in shared human customs and situations, not observational self-reports of inner causes.',
          layer2_whyItMattersAndAnalogy:
            'Consider PI §644: if the game of chess did not exist as a social institution with rules and boards, you could not “intend to play chess” right now—no matter what electrical spark or mental image flashed inside your brain. An intention is not a private seed locked in your head; it is a move anchored in a public practice, like a pawn’s role on a chessboard.',
          layer3_deepMechanism:
            'In PI §§629–660, Wittgenstein examines statements like “For a moment I was going to deceive him” or “I intended to say X.” He shows that no instantaneous inner snapshot or special feeling captures what makes that true; rather, intention is “embedded in its situation, in human customs and institutions” (PI §337/§644) and has natural expressions (PI §647: a cat stalking a bird). Crucially, first-person intention statements are not predictions inferred by watching one’s own body (PI §631–632). Turning to belief in PI §§571–594 and Part II (pp. 193–229), Wittgenstein denies that believing is a continuous inner state or feeling like a toothache. Through Moore’s Paradox (“It is raining, but I do not believe it”), he reveals an asymmetry: saying “I believe p” functions like an assertive commitment to p, whereas “He believes p” reports another person’s attitude/behavior—showing why belief cannot be treated symmetrically as a mere observable inner cause.',
          layer4_dialecticalObjections:
            'Davidsonians (see Verheggen 2017, Ch. 1) grant that Wittgenstein uncovers rich first-person asymmetries, yet insist that an unexpressed intention or standing belief must still exist as a causally efficacious dispositional or neural state if it is to explain why an agent acted at t1 rather than t2. Wittgenstein’s defenders (Scott 1996) counter that treating an intention as a causal antecedent confuses the grammatical criteria by which we ascribe intentions with hidden causal machinery inside the skull.',
          layer5_expertFrontierAndTrap:
            'Primary-Text Trap: Students often conflate PI §§629–660 with “Wittgenstein says intentions do not exist unless acted out.” In fact, Wittgenstein explicitly discusses unfulfilled or interrupted intentions (“I was going to...”, PI §§633–638). His point is that what constitutes that unfulfilled intention is its contextual embedding (what preceded, what one was ready to say/do, the institutional background), NOT a ghostly momentary inner event.',
          primarySource: 'Wittgenstein, L. (1991). Philosophical Investigations, §§571–594, §§629–660, Part II pp. 193–229; Scott (1996).',
          recallAnchor: 'Intention embedded in customs/institutions; natural expression (cat stalking bird); Moore’s Paradox asymmetry.'
        },
        {
          id: 'dse60_u2_c3',
          name: 'Cause vs. Reason and Dissolving the Free-Will Dilemma (Cause and Effect; On the Freedom of Will)',
          tier: 'Expert',
          simpleBasicsHi:
            'Cause and Effect और On the Freedom of Will में Wittgenstein कारण बताने और तर्क (reason) देने के नियमों को अलग करते हैं, और समझाते हैं कि Determinism बनाम Indeterminism की पुरानी लड़ाई नियमों को ज़बरदस्ती समझ लेने की गलती है। अगर कोई वैज्ञानिक आपकी दिमागी तरंगें देखकर बता दे कि आप शतरंज में अगली चाल क्या चलेंगे, तो भी उसने आपका हाथ पकड़कर ज़बरदस्ती नहीं की—पूर्वानुमान लगाना और मजबूर करना दो बिल्कुल अलग बातें हैं।',
          simpleDeepHi:
            'Wittgenstein Hume और Russell के इस विचार को चुनौती देते हैं कि causation सिर्फ बार-बार देखकर लगाया गया inductive अनुमान है; वे ’primitive’ या ’intuitive’ causal reactions की बात करते हैं—जैसे बिना किसी hypothesis के फौरन आग से हाथ खींचना या आवाज़ की तरफ मुड़ना। साथ ही, natural laws ≠ compulsion और randomness ≠ freedom दिखाकर वे फ्री-विल की समस्या को grammar के स्तर पर ही शांत कर देते हैं।',
          layer1_whatIsIt:
            'Across Cause and Effect: An Intuitive Awareness (1976) and On the Freedom of Will (1993), Wittgenstein distinguishes the grammar of causal investigation from the grammar of giving reasons, and argues that the perennial war between determinism and indeterminism rests on confusing natural regularities with external compulsion.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a scientist correctly predicts every move you make in a chess game by studying your brain waves. Does that mean a mysterious force “forced” your hand against your will? Wittgenstein points out that predicting an event is NOT the same as compelling a person—a weather forecast does not force it to rain, and a law of nature is a descriptive regularity, not a policeman twisting your arm.',
          layer3_deepMechanism:
            'In Cause and Effect (1976, pp. 409–425), Wittgenstein challenges Hume’s and Russell’s purely inductive view of causation by pointing to “primitive” or “intuitive” causal reactions—such as instantly looking toward what struck you or pulling away from a flame without formulating a statistical hypothesis. Yet even where causal tracking operates, it differs fundamentally from giving a REASON (also explored in Verheggen 2017, Ch. 1, and Scott 1996): causal claims are empirical hypotheses open to experimental refutation, whereas an agent’s sincere reason is NOT a hypothesis about her own brain—she has non-inductive authority to state her reason, which justifies or makes her action intelligible. In On the Freedom of Will (1993), Wittgenstein dismantles both hard determinism and libertarian indeterminism: determinism wrongly treats natural laws as coercive chains compelling agents, while indeterminism wrongly assumes that an uncaused, random swerve would count as “free agency” (when in fact pure randomness looks like a spasm, not freedom!).',
          layer4_dialecticalObjections:
            'A hardcore compatibilist or Davidsonian might reply: “Even if natural laws do not ‘compel’ us like chains, causal determinism still shows our reasons ARE causes operating under physical laws—so Wittgenstein has only cleared up a metaphor, not refuted causalism.” Verheggen (2017, Ch. 1) shows the deeper stakes: for Wittgenstein, the entire causal-nomological vocabulary belongs to a distinct language-game from rational/agential normativity, whereas Davidson tries to unify both within a single monistic causal world-order.',
          layer5_expertFrontierAndTrap:
            'Expert Nuance: Notice that in Cause and Effect, Wittgenstein does NOT reject the concept of cause—he traces our primitive, pre-theoretical “prototype” of causation (reacting to impact, tracking origin). What he rejects is importing the causal language-game into places where the grammar of reasons, decisions, and non-inductive first-person avowal governs.',
          primarySource: 'Wittgenstein, L. (1976). Cause and Effect: An Intuitive Awareness; Wittgenstein (1993). On the Freedom of Will; Verheggen (2017), Ch. 1.',
          recallAnchor: 'Reasons ≠ inductive hypotheses; natural laws ≠ compulsion; randomness ≠ freedom; primitive causal reaction.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse60_u2_a1',
          title: 'Wittgenstein’s Anti-Volitional Regress and Subtraction Argument',
          proponent: 'Ludwig Wittgenstein',
          sourceWork: 'Philosophical Investigations (1991, §§611–628)',
          premises: [
            'P1: Volitionalists claim that raising my arm voluntarily consists of my arm going up PLUS an inner mental act or experience of willing that causes it.',
            'P2: If willing is a passive experience (like a feeling of innervation), it simply happens to me and cannot explain voluntary agency; if willing is itself an active mental deed, then either I perform it without willing it (contradicting P1) or it requires a prior act of willing (infinite regress).',
            'P3: Subtracting “my arm goes up” from “I raise my arm” reveals no distinct inner trigger or kinaesthetic sensation present in all voluntary actions; instead, voluntariness is anchored in context, non-surprise, and lack of self-observation.'
          ],
          bridgeRule: 'Dilemma (Passivity vs. Regress) + Grammatical Subtraction Test',
          conclusion: '⊢ Voluntary action is NOT constituted by an inner causal “act of will” preceding bodily movement; “willing must be the action itself” (PI §615).',
          classicObjection:
            'Causalists object that in paralysis or phantom-limb experiments, a patient tries to move her arm, feels effort, and nothing moves—proving there IS a separable inner trying/willing!',
          counterReply:
            'Wittgenstein (and Scott 1996) replies that “trying” occurs specifically in contexts of obstacle, effort, or failure, not as an invariable hidden precursor to fluent everyday actions; moreover, even failing to move an arm when trying presupposes the surrounding practice of moving arms and is not a self-standing causal spirit-push.',
          simpleSummaryHi:
            'Wittgenstein volitionalism के खिलाफ दो तरफ से वार करते हैं: अगर ’willing’ कोई passive अंदरूनी feeling है तो वह बस हमारे साथ घटती है, agency नहीं बनती; और अगर वह खुद एक action है तो infinite regress बन जाता है। PI §621 के subtraction test में ’मैं हाथ उठाता हूँ’ में से ’मेरा हाथ ऊपर जाता है’ घटाने पर कोई छुपा हुआ inner act of will नहीं बचता—willing खुद action ही है। Paralysis में ’trying’ के objection पर Wittgenstein (और Scott 1996) कहते हैं कि trying तब दिखता है जब कोई रुकावट या failure हो, हर सामान्य action से पहले नहीं।',
        },
        {
          id: 'dse60_u2_a2',
          title: 'Wittgenstein’s Grammatical Dissolution of Determinism vs. Indeterminism',
          proponent: 'Ludwig Wittgenstein',
          sourceWork: 'On the Freedom of Will (1993, in Philosophical Occasions)',
          premises: [
            'P1: Determinists argue that because human actions follow laws of nature (and could in principle be predicted), agents are compelled and lack freedom.',
            'P2: Laws of nature are descriptive regularities, not coercive agents or external constraints; predictability of a choice does not entail that the agent was forced against her reasons.',
            'P3: Conversely, libertarians who equate freedom with causal indeterminacy (uncaused choices) describe mere chance or caprice, which undermines rather than establishes responsible agency.'
          ],
          bridgeRule: 'Grammatical Therapy (Exposing Category Confusion in Both Poles)',
          conclusion: '⊢ The traditional determinism vs. indeterminism controversy is dissolved as a grammatical confusion between empirical regularity/unpredictability and practical compulsion/freedom.',
          classicObjection:
            'Hard incompatibilists reply that even if laws are not literally “coercive policemen,” if every antecedent physical state strictly entails my choice before I am born, I still lack alternative possibilities in the metaphysically relevant sense.',
          counterReply:
            'Wittgenstein questions the intelligibility of applying “could not have done otherwise” (a practical, rule-and-circumstance modal notion) directly from physical regularity without distortion: calling every lawful event “forced” drains the contrast between voluntary choice and genuine coercion (like being tied up or threatened) of its real meaning.',
          simpleSummaryHi:
            'Wittgenstein determinism और indeterminism दोनों को grammatical confusion बताकर dissolve कर देते हैं। असल बात यह है कि laws of nature सिर्फ descriptive regularities हैं, कोई जबरदस्ती करने वाली ताकत नहीं, इसलिए predictability का मतलब compulsion नहीं होता; दूसरी तरफ uncaused randomness (indeterminism) भी freedom नहीं बल्कि सिर्फ तुक्का (chance) है। Hard incompatibilists के ’could not have done otherwise’ वाले objection पर Wittgenstein कहते हैं कि इस practical phrase को सीधे physical laws पर लागू करना ही गलत भाषा-खेल (language-game) है।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Volition (Wollen / Act of Will)',
          tradition: 'Wittgensteinian Critique of Mentalism',
          literalMeaning: 'Willing or internal mental deciding.',
          technicalMeaning:
            'The supposed private mental event or feeling of innervation hypothesized by James and classical empiricists to cause voluntary bodily movements; rejected by Wittgenstein in PI §§611–628 as incoherent.',
          simpleMeaningHi:
            'Volition (Wollen / Act of Will) वह काल्पनिक अंदरूनी मानसिक घटना या feeling of innervation है जिसे James और पुराने empiricists voluntary movement का कारण मानते थे; Wittgenstein PI §§611–628 में इसे बेमतलब बताकर खारिज करते हैं।',
          contrastTerm: 'Action Embedded in Circumstances',
          sourceAnchor: 'Wittgenstein, PI §§611–621; Scott (1996)'
        },
        {
          term: 'Grammar / Criteria of Intention',
          tradition: 'Later Wittgenstein',
          literalMeaning: 'Publicly governed rules for the meaningful use of psychological concepts.',
          technicalMeaning:
            'The background customs, institutions, and behavioral surroundings (e.g., rules of chess, stalking posture) that give sense to saying someone “intended” something—replacing hidden inner mental objects.',
          simpleMeaningHi:
            'Grammar / Criteria of Intention का मतलब है वे सार्वजनिक नियम, रिवाज और व्यावहारिक हालात (जैसे chess के नियम या बिल्ली का शिकार ताकना) जिनसे ’इरादा’ शब्द को अर्थ मिलता है—न कि मन के अंदर कोई छुपी तस्वीर।',
          contrastTerm: 'Private Inner State / Mental Picture',
          sourceAnchor: 'Wittgenstein, PI §§629–647'
        },
        {
          term: 'Intuitive Causal Awareness',
          tradition: 'Wittgenstein (Cause and Effect)',
          literalMeaning: 'Immediate, non-inferential reaction to what caused an impact.',
          technicalMeaning:
            'A primitive human behavioral response (such as glancing straight at what bumped you) that forms the prototype of our causal language-game, contrasting with both Humean inductive hypotheses and non-causal reason-giving.',
          simpleMeaningHi:
            'Intuitive Causal Awareness वह सीधा, बिना अनुमान (non-inferential) वाला इंसान का स्वाभाविक रिएक्शन है—जैसे धक्का लगते ही तुरंत मुड़कर देखना—जो हमारे causal language-game की बुनियाद है और reason देने से अलग है।',
          contrastTerm: 'Giving a Reason (Rational Justification)',
          sourceAnchor: 'Wittgenstein (1976), Cause and Effect, Philosophia 6'
        },
        {
          term: 'Moore’s Paradox',
          tradition: 'Wittgenstein on Belief',
          literalMeaning: 'Asserting “p, though I do not believe that p.”',
          technicalMeaning:
            'An absurdity that is logically consistent as a third-person description (“p, though he does not believe p”) yet unassertable in the first-person present, revealing that “I believe p” expresses commitment to p rather than an introspective report of an internal state.',
          simpleMeaningHi:
            'Moore’s Paradox ’बारिश हो रही है, पर मैं यह नहीं मानता’ जैसा अजीब बयान है जो तीसरे व्यक्ति (’वह नहीं मानता’) में तो ठीक है, पर first-person में बेतुका लगता है; इससे पता चलता है कि ’I believe p’ किसी अंदरूनी हालत की रिपोर्ट नहीं बल्कि p के प्रति commitment है।',
          contrastTerm: 'Third-Person Psychological Report',
          sourceAnchor: 'Wittgenstein, PI Part II, pp. 190–229; §§571–594'
        }
      ]
    },
    {
      unitNumber: 3,
      unitTitle: 'Ontology of Actions',
      whatThisUnitCovers:
        'Investigates the fundamental metaphysical question: what sort of entity IS a human action? Contrasts Donald Davidson’s ontology of actions as concrete, coarse-grained event-particulars (Events as Particulars), Charles Landesman’s thesis that actions are repeatable universals/act-types (Actions as Universals), Helen Steward’s process-ontology challenge via the imperfective paradox (Actions as Processes), and David Charles’s Aristotelian integration of processes, activities, and actions.',
      simpleIntro:
        'Suppose you flip a switch, turn on the kitchen light, wake up your sleeping cat, and alert a burglar outside—all with one flick of your thumb! Wait: did you perform FOUR separate actions, or just ONE action described four different ways? And is an action a finished, one-off "thing" like a flash of lightning, a repeatable pattern like "signing a check," or an unfolding movie-in-progress like "walking to school"? Unit 3 enters the metaphysics of action through Donald Davidson, Charles Landesman, Helen Steward, and David Charles.',
      simpleIntroHi:
        'मान लीजिए आपने अंगूठे के एक इशारे से स्विच दबाया, किचन की लाइट जलाई, सोती हुई बिल्ली को जगा दिया और बाहर खड़े चोर को भी सतर्क कर दिया! ज़रा रुकिए: क्या आपने चार अलग-अलग actions किए, या फिर एक ही action को चार अलग तरीकों से बताया गया? और आखिर एक action है क्या—बिजली की चमक जैसा एक बार होने वाला Event, ’चेक साइन करने’ जैसा बार-बार दोहराया जाने वाला Type, या ’स्कूल पैदल जाने’ जैसा चलता हुआ Process? Unit 3 में हम Donald Davidson, Charles Landesman, Helen Steward और David Charles के साथ actions की असली बनावट यानी ontology को समझेंगे।',
      readingGuides: [
        {
          citation: 'Davidson, D. (2001) — The Individuation of Events / Events as Particulars',
          simpleTakeaway:
            'If one flick of your finger flips the switch, lights the room, and alerts a burglar, Davidson says you didn’t perform three stacked actions—you did ONE physical event that gets three different descriptions! Think of one person who is both "the mayor" and "Maya’s dad": one thing, multiple labels, not multiple people crowded in one suit.',
          deepInsight:
            'Davidson defends a "coarse-grained" ontology of actions as concrete, unrepeatable event particulars—against "fine-grained" property-exemplification theories (like Alvin Goldman’s) that multiply actions whenever descriptions differ. One physical bodily movement can be intentionally described in one way (flipping the switch) and unintentionally in another (alerting the prowler) while remaining numerically one event.',
          simpleTakeawayHi:
            'अगर आपकी एक उंगली हिलाने से स्विच दबता है, कमरा रोशन होता है और चोर अलर्ट हो जाता है, तो Davidson कहते हैं कि आपने तीन चिपके हुए काम नहीं किए—आपने सिर्फ एक physical event किया जिसे तीन अलग-अलग नाम या descriptions मिल गए! यह बिल्कुल एक ही इंसान को ’मेयर’ और ’माया के पापा’ कहने जैसा है: इंसान एक ही है, बस लेबल अलग हैं।',
          deepInsightHi:
            'Davidson Alvin Goldman जैसे Fine-Grained theories (जो हर अलग description पर नया action मानती हैं) के मुकाबले अपनी Coarse-Grained ontology बचाते हैं, जहाँ actions concrete और unrepeatable Event Particulars हैं। एक ही शारीरिक हरकत एक description के तहत intentional (’स्विच दबाना’) और दूसरे के तहत unintentional (’चोर को अलर्ट करना’) हो सकती है, पर संख्या में वह एक ही event रहती है।',
        },
        {
          citation: 'Landesman, C. (1969) — Actions as Universals (APQ, 6[3], pp. 247–252)',
          simpleTakeaway:
            'Suppose you and your friend both raise your right hands at noon. Obviously, two separate events happened—yet in another sense, you both performed "the same action"! Landesman reminds us that we talk about actions as repeatable general types (universals, like "voting" or "waving"), not just unique one-time physical sparks, raising sharp puzzles for event-only theories.',
          deepInsight:
            'Landesman challenges purely particularist event-ontologies by arguing that actions are fundamentally repeatable universals (act-types) instantiated by concrete performances. Distinguishing token occurrences from generic action-types, he shows how moral rules, skills, and intentions typically target generalizable act-universals rather than one-off spatiotemporal particulars.',
          simpleTakeawayHi:
            'मान लीजिए आप और आपका दोस्त ठीक दोपहर बारह बजे अपना दाहिना हाथ उठाते हैं। बेशक दो अलग घटनाएँ हुईं, लेकिन एक दूसरी नज़र से देखें तो आप दोनों ने ’एक ही काम’ (the same action) किया! Landesman याद दिलाते हैं कि हम अक्सर actions को दोहराए जाने वाले general types या Universals (जैसे ’वोट देना’ या ’हाथ हिलाना’) के रूप में देखते हैं, न कि सिर्फ एक बार होने वाले unique sparks की तरह।',
          deepInsightHi:
            'Landesman शुद्ध particularist event-ontologies को चुनौती देते हुए कहते हैं कि actions बुनियादी तौर पर repeatable Universals (Act-Types) हैं जो अलग-अलग performances में साकार होते हैं। वे token occurrences और generic action-types में फर्क करके दिखाते हैं कि नैतिक नियम, कौशल और इरादे अक्सर सामान्य act-universals पर टिके होते हैं, न कि एक बार घटने वाले particulars पर।',
        },
        {
          citation: 'Steward, H. (2012) — Actions as Processes (Philosophical Perspectives, 26[1], 373–388)',
          simpleTakeaway:
            'If you are halfway across the street when a car honks and makes you run back, were you "crossing the street"? Yes—even though you never finished! Davidson treated actions as completed event-packages, yet Helen Steward argues actions are unfolding "processes" happening right now over time, guided moment by moment by an active, living agent.',
          deepInsight:
            'Steward critiques Davidson’s event-ontology by recovering the ontological category of ongoing "processes" (marked by progressive aspect: "is walking") as distinct from completed "events" ("walked"). Because processes endure through change, admit interruption before completion, and remain dynamically steered by an agent, treating actions as processes captures live agential control far better than static event-particulars.',
          simpleTakeawayHi:
            'अगर आप सड़क के बीच में थे तभी एक कार ने हॉर्न बजाया और आप वापस दौड़ गए, तो क्या आप ’सड़क पार कर रहे थे’? हाँ—भले ही आप पूरा पार कभी नहीं कर पाए! Davidson ने actions को पूरे हो चुके event-packages की तरह देखा, लेकिन Helen Steward तर्क देती हैं कि actions समय के साथ लगातार चलने वाले Processes हैं जिन्हें एक जीवित agent हर पल चलाता है।',
          deepInsightHi:
            'Steward Davidson की event-ontology की आलोचना करते हुए पूरा हो चुके ’events’ (’walked’) से अलग चल रहे ’processes’ (progressive aspect: ’is walking’) की श्रेणी को सामने लाती हैं। चूँकि processes बदलाव के बीच चलते रहते हैं, पूरे होने से पहले रुक भी सकते हैं और agent के सीधे नियंत्रण में रहते हैं, इसलिए इन्हें process मानना जीवित agential control को कहीं बेहतर पकड़ता है।',
        },
        {
          citation: 'Charles, D. (2018) — Processes, Activities, and Actions (Process, Action, and Experience)',
          simpleTakeaway:
            'Compare "building a chair" (which has a finish line—once the chair is done, you stop) with "enjoying music" or "living bravely" (which is complete at every single moment you do it!). Reaching back to Aristotle, David Charles distinguishes incomplete processes heading toward a goal from pure "activities," sharpening how human actions unfold in time.',
          deepInsight:
            'Reviving Aristotle’s Metaphysics Theta distinction between kinēsis (goal-directed, incomplete process) and energeia (complete activity), Charles tests contemporary process-theories of action like Steward’s. He argues that fully grasping intentional agency requires distinguishing processes that unfold toward an external end-state from activities whose value and completion reside within the ongoing performance itself.',
          simpleTakeawayHi:
            '’कुर्सी बनाना’ (जिसकी एक मंजिल है—कुर्सी बनते ही काम खत्म) और ’संगीत का मज़ा लेना’ या ’बहादुरी से जीना’ (जो हर पल अपने आप में पूरा है) की तुलना कीजिए। Aristotle की पुरानी समझ को वापस लाते हुए David Charles लक्ष्य की तरफ बढ़ते अधूरे processes और शुद्ध activities में फर्क करते हैं, जिससे हमारी समझ और पैनी होती है कि इंसानी काम समय में कैसे फैलते हैं।',
          deepInsightHi:
            'Aristotle के Metaphysics Theta के kinēsis (लक्ष्य-निर्देशित, अधूरा process) और energeia (पूर्ण activity) के भेद को जिंदा करते हुए, Charles Steward जैसी आधुनिक process-theories की परख करते हैं। उनका तर्क है कि intentional agency को पूरी तरह समझने के लिए हमें बाहरी नतीजे की ओर जाने वाले processes और उन activities में फर्क करना होगा जिनका मूल्य और पूर्णता उनके चलते रहने में ही बसी होती है।',
        },
      ],
      concepts: [
        {
          id: 'dse60_u3_c1',
          name: 'Events as Coarse-Grained Particulars (Davidson)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Donald Davidson के लिए actions दरअसल events की ही एक किस्म हैं, और events समय व जगह में एक ही बार घटने वाले concrete, unrepeatable Particulars होते हैं जिन्हें कई अलग-अलग descriptions से पुकारा जा सकता है। जैसे Morning Star और Evening Star दो अलग नाम होकर भी एक ही ग्रह Venus को दिखाते हैं, वैसे ही ’स्विच दबाना’, ’लाइट जलाना’ और ’चोर को अलर्ट करना’ तीन अलग काम नहीं बल्कि अलग-अलग वजहों से पहचाना गया एक ही event है।',
          simpleDeepHi:
            '‘Events as Particulars’ में Davidson Roderick Chisholm के इस विचार का विरोध करते हैं कि events दोहराए जा सकने वाले abstract propositions या states of affairs हैं। Davidson की Coarse-Grained Particularism के मुताबिक हर event एक खास समय और स्थान पर एक ही बार घटता है—अगर मैं आज घर पैदल गया और कल फिर गया, तो वह दो अलग event-particulars हैं, चाहे उनकी कहानी एक जैसी हो।',
          layer1_whatIsIt:
            'For Donald Davidson, actions are a subclass of events, and events are concrete, unrepeatable, dated particulars—individual occurrences in space and time (like Brutus’s stabbing of Caesar on the Ides of March) that can be referred to under many different descriptions.',
          layer2_whyItMattersAndAnalogy:
            'Think of the Morning Star and the Evening Star: two distinct descriptions picking out one single planet (Venus). Davidson treats actions the exact same way: “Jones flipping the switch,” “Jones turning on the light,” and “Jones alerting the prowler” are NOT three stacked ghostly actions happening on top of each other—they are three descriptions of ONE concrete particular event.',
          layer3_deepMechanism:
            'In “Events as Particulars” (2001), Davidson defends particularism against Roderick Chisholm’s view that events are abstract propositions/states of affairs that can recur. For Davidson, an event occurs once at a specific time and place and cannot repeat identically; if I walk home today and walk home tomorrow, those are two numerically distinct event-particulars of the same general type. Davidson’s individuation is coarse-grained: one primitive bodily movement (say, moving a finger) IS identical with its causally downstream descriptions (flipping the switch, alerting the prowler) whenever they share the same physical event. Crucially, treating events as particulars allows them to be the direct relata of singular causal statements (e1 caused e2) and the domain of existential quantification in action-sentences.',
          layer4_dialecticalObjections:
            'Fine-grained theorists (like Jaegwon Kim’s property-exemplification account or Alvin Goldman’s act-generation) object that flipping the switch and alerting the prowler CANNOT be identical because they have different properties: flipping the switch was intentional, whereas alerting the prowler was unintentional; moreover, flipping the switch caused the light to go on, which then caused the prowler to be alerted (so flipping caused alerting, and nothing causes itself!). Davidson replies that “intentional” applies to descriptions/intensional contexts, and “flipping the switch caused the alerting” confuses describing an event in terms of its effect with distinct events.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Never confuse Davidson’s “coarse-grained event identity” with “actions have no structure.” Saying that flipping the switch = alerting the prowler does NOT mean “flipping the switch” and “alerting the prowler” have the same meaning or the same intentional status! Identity holds extensionally for the particular event, while intentionality remains sensitive to description.',
          primarySource: 'Davidson, D. (2001). Events as Particulars. In Essays on actions and events.',
          recallAnchor: 'Coarse-grained particularism: one dated concrete event under multiple causal descriptions; anti-Chisholm (not repeatable propositions).'
        },
        {
          id: 'dse60_u3_c2',
          name: 'Actions as Universals and Act-Types (Landesman)',
          tier: 'Advanced',
          simpleBasicsHi:
            'Charles Landesman इस particularist सोच को चुनौती देते हुए कहते हैं कि actions दरअसल Universals (यानी दोहराए जा सकने वाले Act-Types) हैं, न कि सिर्फ एक बार होकर खत्म हो जाने वाली घटनाएँ। अगर दो वायलिन वादक एक ही C-major scale बजाएँ या आप हर सुबह दरवाज़ा खोलें, तो आम भाषा में हम यही कहते हैं कि दोनों ने ’वही काम’ किया—ठीक जैसे कई लाल सेबों में ’लालपन’ (redness) एक ही Universal होता है।',
          simpleDeepHi:
            '1969 के अपने पेपर में Landesman खुद Action (जिसे दोहराया जा सकता है, सिखाया जा सकता है, या जिसका आदेश दिया जा सकता है) और उसके concrete instantiations या dated doings (performances) में फर्क करते हैं। हालाँकि इससे एक नया तनाव भी खड़ा होता है कि अगर actions abstract universals हैं, तो वे दुनिया में भौतिक कारण-असर (causal efficacy) कैसे पैदा करते हैं।',
          layer1_whatIsIt:
            'Charles Landesman challenges particularism by proposing that actions are universals (repeatable act-types or properties/relations exemplified by agents at times) rather than unrepeatable concrete event-particulars.',
          layer2_whyItMattersAndAnalogy:
            'Suppose two violinists both play the exact same C-major scale, or you open your front door every morning. Ordinary language naturally says they performed “the same action,” and you did “the same action twice.” Just as “redness” is a universal shared by many red apples, Landesman treats “opening the door” as a repeatable universal shared by many individual doings or performances.',
          layer3_deepMechanism:
            'In “Actions as Universals: An Inquiry into the Metaphysics of Action” (American Philosophical Quarterly 6(3), 1969, pp. 247–252), Landesman distinguishes between an ACTION (what can be repeated, shared by different agents, commanded, or intended—e.g., raising one’s right hand) and an individual PERFORMANCE or EVENT (a concrete instantiation or exemplification of that action-universal at a particular time). By analyzing “S performed action A at time t” as an agent S exemplifying the universal A at t, Landesman avoids populating ontology with mysterious bare event-particulars underneath every verb, while accounting naturally for general action-talk (“we did the exact same thing”).',
          layer4_dialecticalObjections:
            'Davidsonians launch two formidable replies: First, how can an abstract universal (which has no spatial location or temporal date) CAUSE a window to break or be done “quickly in the kitchen at noon”? It is concrete particulars, not repeatable universals, that shatter glass and occur at noon! Second, Landesman’s distinction between “action” (universal) and “performance” (particular instantiation) arguably concedes that concrete event-particulars (performances) are still needed whenever we speak of causal impact and dated happenings.',
          layer5_expertFrontierAndTrap:
            'Subtle Trap: Do not confuse Landesman’s “Actions as Universals” with Chisholm’s “Events as Propositions.” Chisholm reduces events generally to propositional states of affairs (which can recur or fail to obtain), whereas Landesman focuses specifically on the metaphysics of human ACTIONS as repeatable act-types/properties exemplified by agents, contrasting them with dated performances.',
          primarySource: 'Landesman, C. (1969). Actions as universals: An inquiry into the metaphysics of action. APQ, 6(3), 247–252.',
          recallAnchor: 'Actions = repeatable act-types/universals; dated doings = instantiations/performances; tension with causal efficacy.'
        },
        {
          id: 'dse60_u3_c3',
          name: 'Actions as Unfolding Processes and Aristotelian Activities (Steward & Charles)',
          tier: 'Expert',
          simpleBasicsHi:
            'Helen Steward कहती हैं कि actions कोई पूरे हो चुके event-particulars नहीं, बल्कि लगातार आगे बढ़ते हुए unfolding Processes हैं—जैसे अगर कोई सड़क पार करते-करते बीच में हादसे से रुक जाए, तो उसने सड़क पार करने का पूरा event नहीं किया, पर वह सचमुच सड़क पार कर रही थी। David Charles इसी बात को आगे बढ़ाते हुए Aristotle के दो रूपों—लक्ष्य की तरफ जाते हुए process (kinēsis) और हर पल पूरे होने वाले activity (energeia)—का फर्क जोड़ते हैं।',
          simpleDeepHi:
            'Steward (2012) Imperfective Paradox का इस्तेमाल करती हैं: ’S घर बना रहा था’ सच हो सकता है भले ही ’S ने घर बनाया’ कभी सच न हो, जो साबित करता है कि action के केंद्र में ongoing agential steering है, न कि पूरा हुआ नतीजा। David Charles (2018) इसमें जोड़ते हैं कि घर बनाने जैसे goal-directed kinēsis को विचार करने या संगीत सुनने जैसी atelic energeia से अलग समझना ज़रूरी है।',
          layer1_whatIsIt:
            'Helen Steward argues that actions are NOT completed event-particulars at all, but dynamic, unfolding PROCESSES (entities defined by ongoing progress rather than finished completion); David Charles deepens this by adapting Aristotle’s distinction between goal-directed processes (kinēseis) and atelic activities (energeiai).',
          layer2_whyItMattersAndAnalogy:
            'Suppose Mary is walking across the street to buy bread, and halfway across a cyclist knocks her down so she never reaches the bakery. She never completed the “event” of walking to the bakery—yet she undeniably WAS walking to the bakery! An event-ontology struggles to locate what she was doing because the finished package never happened; a process-ontology captures the live, ongoing unfolding right before it was cut short.',
          layer3_deepMechanism:
            'In “Actions as Processes” (Philosophical Perspectives 26(1), 2012, pp. 373–388), Helen Steward exploits the imperfective paradox (from progressive aspect semantics): “S is V-ing” (e.g., “Mary is building a house”) can be true even if “S V-ed” (“Mary built a house”) never becomes true due to interruption. Events are closed, bounded wholes that exist only if completed (or if they have fixed temporal parts), whereas processes are continuant-like dynamic unfoldings present in full progress at intermediate times—crucially allowing the agent to exercise ongoing agential control, steer, or halt mid-way. David Charles (“Processes, Activities, and Actions,” 2018) refines this neo-Aristotelian picture by distinguishing: (1) Processes (kinēseis)—changes structured toward an external telos/endpoint, which remain incomplete until that limit is reached (building a house); and (2) Activities (energeiai)—doings whose end is internal and complete at every moment of occurrence (thinking, seeing, enjoying), showing how human actions combine processive unfolding toward intended goals with active exercise of agential capacities.',
          layer4_dialecticalObjections:
            'Event-theorists (following Davidson) reply that an interrupted house-building simply means an EARLIER event-particular occurred—say, “laying two rows of bricks”—which falls short of the description “building a house,” so we do not need a new ontological category of processes. Steward counters that “laying two rows of bricks” does not capture the intentional teleological unity of WHAT Mary was doing (building a house), and treating actions as static four-dimensional event-blocks strips away the real-time steering role of the agent.',
          layer5_expertFrontierAndTrap:
            'Expert Trap: Be careful not to collapse Steward (2012) and Charles (2018) into identical views. Steward argues broadly that actions belong to the ontological category of processes rather than events; Charles insists that we must ALSO separate teleological processes (kinēseis, incomplete while underway) from activities (energeiai, complete at each instant), warning against forcing all actions into a single flat mold.',
          primarySource: 'Steward, H. (2012). Actions as processes. Philosophical Perspectives, 26(1), 373–388; Charles, D. (2018). Processes, activities, and actions.',
          recallAnchor: 'Imperfective paradox (“was V-ing” without “V-ed”); Steward’s agential steering; Charles’s Aristotelian kinēsis vs. energeia.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse60_u3_a1',
          title: 'Davidson’s Coarse-Grained Individuation of Actions as Event-Particulars',
          proponent: 'Donald Davidson',
          sourceWork: 'Events as Particulars (2001) & Agency',
          premises: [
            'P1: An agent’s primitive bodily movement (e.g., moving a finger) is a concrete, dated, unrepeatable particular event e.',
            'P2: Consequences brought about by e (such as turning on a light or alerting a prowler) license redescribing the agent as having “turned on the light” or “alerted the prowler,” without requiring the agent to perform new physical movements.',
            'P3: Treating each description as a distinct action multiplies entities unnecessarily and obscures how the same event can be intentional under one description and unintentional under another.'
          ],
          bridgeRule: 'Ontological Parsimony + Extensional Identity Across Causal Redescriptions',
          conclusion: '⊢ One and the same particular event-action can satisfy multiple incompatible intentionality descriptions (“flipping the switch” = “alerting the prowler”).',
          classicObjection:
            'Fine-grained theorists (Kim, Goldman) object via Leibniz’s Law: flipping the switch was intentional and happened before the prowler heard it, whereas alerting the prowler was unintentional and occurred only when the prowler heard it—so they cannot be identical.',
          counterReply:
            'Davidson replies that “intentional” is an intensional/opaque predicate sensitive to how the event is described (not a bare extensional property of e), and spatial/temporal mismatches rest on conflating the event with its later causal consequences.',
          simpleSummaryHi:
            'Davidson का coarse-grained view कहता है कि उंगली हिलाना एक ही concrete, dated event-particular (e) है, जिसे उसके असर के आधार पर ’switch दबाना’, ’light जलाना’ या ’prowler को सतर्क करना’ जैसे कई descriptions दिए जा सकते हैं। हर description के लिए नया action मानने से बेवजह entities बढ़ जाती हैं। Fine-grained theorists (Kim, Goldman) Leibniz’s Law से टोकते हैं कि एक description intentional है और दूसरा नहीं, तो Davidson जवाब देते हैं कि ’intentional’ कोई bare physical property नहीं बल्कि description-sensitive (intensional) predicate है।',
        },
        {
          id: 'dse60_u3_a2',
          title: 'Steward’s Imperfective Paradox Argument for Actions as Processes',
          proponent: 'Helen Steward',
          sourceWork: 'Actions as Processes (Philosophical Perspectives 26, 2012)',
          premises: [
            'P1: An agent can genuinely be engaged in an intentional action—e.g., “Mary is crossing the street” or “Mary is building a house”—and be interrupted before completion, so that “Mary crossed the street” or “Mary built a house” is never true.',
            'P2: Completed event-particulars (accomplishments) cannot exist partially or occur without reaching their defining boundary; if Mary never crossed the street, no “street-crossing event” occurred.',
            'P3: Yet Mary undeniably exercised real, intentional agency while underway, which requires an ontological bearer capable of unfolding through time and being interrupted without ceasing to be what it was directed toward.'
          ],
          bridgeRule: 'Semantic-to-Ontological Inference from the Imperfective Paradox',
          conclusion: '⊢ Actions are dynamic unfolding processes (which can be interrupted mid-course) rather than completed event-particulars.',
          classicObjection:
            'Davidsonian event-theorists object that Mary simply performed a shorter completed event (e.g., “walking halfway across the street”) under a partial description.',
          counterReply:
            'Steward rejoins that “walking halfway across” was never what Mary intended or was doing; describing it solely via what accidentally happened after the interruption erases the teleological unity and ongoing agential guidance present during the action.',
          simpleSummaryHi:
            'Helen Steward imperfective paradox से दिखाती हैं कि ’Mary सड़क पार कर रही है’ या ’घर बना रही है’ सच हो सकता है, भले ही वह बीच में रुक जाए और काम कभी पूरा न हो। चूँकि completed event-particulars आधे-अधूरे नहीं हो सकते, इसलिए actions असल में dynamic unfolding processes हैं जो समय के साथ चलते हैं और बीच में रोके जा सकते हैं। Event-theorists कहते हैं कि Mary ने ’आधी सड़क पार करने’ का छोटा event पूरा किया, पर Steward का जवाब है कि Mary का इरादा आधी सड़क पार करना था ही नहीं—उसकी असली agency पूरा रास्ता पार करने की process थी।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Event-Particular',
          tradition: 'Davidsonian Metaphysics of Action',
          literalMeaning: 'A unique, unrepeatable happening in space and time.',
          technicalMeaning:
            'A concrete, dated token occurrence (contrast: abstract universal or proposition) that serves as the relatum of causal relations and the referent of multiple action descriptions.',
          simpleMeaningHi:
            'Event-Particular समय और स्थान में घटने वाली एक अनोखी, दुबारा न दोहराई जाने वाली ठोस घटना है, जो causal relations में हिस्सा लेती है और जिसे कई अलग descriptions से बुलाया जा सकता है।',
          contrastTerm: 'Repeatable Act-Type / Propositional State of Affairs',
          sourceAnchor: 'Davidson (2001), Events as Particulars'
        },
        {
          term: 'Action-Universal (Act-Type)',
          tradition: 'Metaphysics of Action (Landesman)',
          literalMeaning: 'A general kind of doing shareable across agents and times.',
          technicalMeaning:
            'A repeatable property or relation (e.g., “raising one’s hand”) instantiated by concrete performances at particular times, accounting for how two people can perform “the same action.”',
          simpleMeaningHi:
            'Action-Universal (Act-Type) काम करने का एक ऐसा सामान्य प्रकार (जैसे ’हाथ उठाना’) है जिसे अलग-अलग लोग या एक ही इंसान अलग वक्त पर दोहरा सकता है, और हर बार का ठोस काम उसका dated performance होता है।',
          contrastTerm: 'Dated Performance / Event-Particular',
          sourceAnchor: 'Landesman (1969), Actions as Universals'
        },
        {
          term: 'Imperfective Paradox',
          tradition: 'Process Philosophy of Action (Steward)',
          literalMeaning: 'The asymmetry between “is doing X” and “has done X.”',
          technicalMeaning:
            'The semantic and metaphysical fact that progressive action-sentences (“S is baking a cake”) can be true at a time even if the action is interrupted and the perfective (“S baked a cake”) never becomes true—motivating actions as processes.',
          simpleMeaningHi:
            'Imperfective Paradox इस फर्क को दिखाता है कि ’S केक बना रहा है’ सच हो सकता है भले ही काम बीच में रुक जाए और ’S ने केक बना लिया’ कभी सच न हो—यही Steward को actions को completed event नहीं बल्कि process मानने की वजह देता है।',
          contrastTerm: 'Completed Event / Accomplishment',
          sourceAnchor: 'Steward (2012), Actions as Processes'
        },
        {
          term: 'Kinēsis vs. Energeia',
          transliteration: 'κίνησις vs. ἐνέργεια',
          tradition: 'Neo-Aristotelian Action Theory (David Charles)',
          literalMeaning: 'Motion/process toward a limit vs. active actuality.',
          technicalMeaning:
            'David Charles’s distinction between goal-directed processes (kinēseis, incomplete until their external telos is achieved, like walking to the market) and activities (energeiai, complete at every instant of performance, like thinking or seeing).',
          simpleMeaningHi:
            'Kinēsis vs. Energeia David Charles (और Aristotle) का फर्क है: kinēsis ऐसे goal-directed processes हैं जो मंजिल (telos) तक पहुँचने से पहले अधूरे रहते हैं (जैसे बाज़ार चलकर जाना), जबकि energeia ऐसी activities हैं जो हर पल में पूरी होती हैं (जैसे देखना या सोचना)।',
          contrastTerm: 'Undifferentiated Event-Ontology',
          sourceAnchor: 'Charles (2018), Processes, Activities, and Actions'
        }
      ]
    },
    {
      unitNumber: 4,
      unitTitle: 'Action-Words and Action-Sentences',
      whatThisUnitCovers:
        'Connects philosophy of language to action ontology and responsibility: examines Davidson’s logical-form analysis of action-verbs and adverbial modifiers via existential quantification over events (Logical Form of Action-Sentences), explores the extension vs. intension of action-words under intentional descriptions, and studies J. L. Austin’s ordinary-language method of analyzing justifications, excuses, and aberrant contexts (A Plea for Excuses).',
      simpleIntro:
        'Pay close attention to the tiny words we use every day when talking about what people do! Saying "Maya buttered the toast slowly in the bathroom at midnight" looks effortless—yet traditional logic couldn’t figure out why dropping "at midnight" still leaves the sentence true! Meanwhile, saying "I didn’t mean to spill the coffee—it slipped" or "I only threw it because a wasp stung me" uses subtle excuses to draw the line between mistakes, accidents, and blame. Unit 4 explores the language of action through Donald Davidson’s logical grammar and J. L. Austin’s delightful study of everyday excuses.',
      simpleIntroHi:
        'हम लोगों के कामों के बारे में बात करते समय जो छोटे-छोटे शब्द इस्तेमाल करते हैं, उन पर ध्यान दीजिए! ’माया ने आधी रात को बाथरूम में धीरे-धीरे टोस्ट पर मक्खन लगाया’ कहना कितना आसान लगता है, लेकिन पारंपरिक logic यह नहीं समझा पा रही थी कि ’आधी रात को’ हटा देने पर भी बाकी वाक्य सच क्यों बना रहता है! दूसरी तरफ, ’मेरा कॉफी गिराने का इरादा नहीं था—हाथ फिसल गया’ या ’ततैये ने काट लिया इसलिए फेंक दिया’ जैसे रोज़मर्रा के बहाने गलतियों, हादसों और जिम्मेदारी की बारीक रेखा खींचते हैं। Unit 4 में हम Donald Davidson के logical grammar और J. L. Austin के बहाने वाले दिलचस्प विश्लेषण से action की भाषा को समझेंगे।',
      readingGuides: [
        {
          citation: 'Davidson, D. (2001) — The Logical Form of Action Sentences (pp. 105–122)',
          simpleTakeaway:
            'If "Jones buttered the toast slowly in the bathroom," we immediately know "Jones buttered the toast" must also be true! Yet why does that simple drop-off rule work logically? Davidson had a famous brainwave: the hidden meaning of the sentence says "There exists some event e that was a buttering of toast by Jones, and e was slow, and e happened in the bathroom"—proving everyday grammar quietly assumes events exist!',
          deepInsight:
            'Davidson solves the problem of adverbial modification in formal semantics by proposing existential quantification over events: action-verbs introduce an implicit event variable, while adverbs function as predicates of that event (∃e [Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e)]). Furthermore, noting that intentionality creates referential opacity—making "intentional under description A" false under description B—he connects logical form to event-particularism.',
          simpleTakeawayHi:
            'अगर यह सच है कि ’Jones ने बाथरूम में धीरे-धीरे टोस्ट पर मक्खन लगाया’, तो हम तुरंत समझ जाते हैं कि ’Jones ने टोस्ट पर मक्खन लगाया’ भी सच है! पर पुराने logic के नियमों में यह सीधा drop-off कैसे काम करता है? Davidson ने इसका कमाल का हल निकाला: वाक्य का असली मतलब कहता है कि ’कोई एक event e मौजूद है जो Jones द्वारा टोस्ट पर मक्खन लगाना था, और e धीरे था, और e बाथरूम में हुआ’—यानी हमारी भाषा खुद मानकर चलती है कि events असली हैं!',
          deepInsightHi:
            'Davidson formal semantics में adverbial modification की समस्या को Existential Quantification over Events से हल करते हैं: action-verbs एक छुपा हुआ event variable लाते हैं, और adverbs उसी event के predicates बन जाते हैं (∃e [Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e)])। साथ ही, वे दिखाते हैं कि ’intentionally’ जैसे शब्द Referential Opacity पैदा करते हैं, जिससे logical form सीधे event-particularism से जुड़ जाती है।',
        },
        {
          citation: 'Austin, J. L. (1970) — A Plea for Excuses (Philosophical Papers, pp. 175–204)',
          simpleTakeaway:
            'Instead of starting with giant abstract slogans like "Freedom of the Will," J. L. Austin asks us to study the clever everyday excuses people give when things go wrong: "It was an accident," "I did it by mistake," "I wasn’t thinking," "I had no choice." Studying these tiny differences—like shooting your donkey by mistake versus shooting mine by accident—reveals the rich map of real human responsibility!',
          deepInsight:
            'Austin models ordinary-language philosophy as "linguistic phenomenology," distinguishing "justifications" (accepting responsibility while arguing the act was right) from "excuses" (admitting the act was bad while denying full responsibility). By dissecting fine-grained distinctions—mistake vs. accident, inadvertence vs. carelessness, compulsion vs. temptation—Austin exposes how classical determinism overlooks the actual nuances of agential breakdown.',
          simpleTakeawayHi:
            '’Freedom of the Will’ जैसे बड़े-बड़े नारों से शुरू करने के बजाय J. L. Austin कहते हैं कि उन चतुर और आम बहानों को ध्यान से देखिए जो लोग काम बिगड़ने पर देते हैं: ’यह एक accident था’, ’मुझसे गलती से (by mistake) हो गया’, ’मेरा ध्यान नहीं था’, ’कोई चारा नहीं था’। आपका गधा गलती से (by mistake) मार देने बनाम हादसे से (by accident) मेरा ही गधा मार देने के छोटे से फर्क को समझना असली इंसानी जिम्मेदारी का पूरा नक्शा खोल देता है!',
          deepInsightHi:
            'Austin ordinary-language philosophy को ’linguistic phenomenology’ के रूप में पेश करते हुए Justifications (जहाँ आप जिम्मेदारी कबूल करते हुए काम को सही ठहराते हैं) और Excuses (जहाँ काम गलत मानते हुए पूरी जिम्मेदारी से बचते हैं) में फर्क करते हैं। Mistake बनाम accident, inadvertence बनाम carelessness, और compulsion बनाम temptation जैसी बारीकियों को खोलकर वे दिखाते हैं कि क्लासिकल determinism वास्तविक agential breakdown की इन परतों को अनदेखा कर देता है।',
        },
      ],
      concepts: [
        {
          id: 'dse60_u4_c1',
          name: 'Verbs, Adverbs, and Existential Event-Quantification (Davidson)',
          tier: 'Intermediate',
          simpleBasicsHi:
            'Davidson कई adverbs वाले action-sentences (जैसे ’Jones ने आधी रात को बाथरूम में चाकू से धीरे-धीरे टोस्ट पर मक्खन लगाया’) को एक छुपे हुए quantifier ’there exists an event e’ (∃e) के ज़रिए समझते हैं, जिससे हर adverb उसी event के बारे में एक अलग जोड़ (conjunct) बन जाता है। बिना इसके, standard textbook logic यह नहीं समझा पाती कि इस लंबे वाक्य में से कोई भी adverb हटाने पर छोटा वाक्य अपने-आप सच क्यों बना रहता है।',
          simpleDeepHi:
            '‘The Logical Form of Action Sentences’ में Davidson बताते हैं कि अगर ’buttered’ को एक fixed-place predicate मानें, तो हर नए adverb के साथ predicate की जगहें (variable polyadicity) बदलनी पड़ेंगी और नियम टूट जाएंगे। लेकिन ∃e (... ∧ Slowly(e) ∧ In(bathroom, e)) लेने पर कोई भी adverb हटाना सीधा ∧-elimination बन जाता है—जो यह भी साबित करता है कि हमारी भाषा events की ontology को भीतर से मानती है।',
          layer1_whatIsIt:
            'Davidson analyzes ordinary action-sentences with multiple adverbs (e.g., “Jones buttered the toast slowly in the bathroom with a knife at midnight”) by introducing a hidden existential quantifier over events (∃e), turning every adverbial modifier into a separate conjunct about that event.',
          layer2_whyItMattersAndAnalogy:
            'Suppose a witness says “Jones buttered the toast slowly in the kitchen with a knife.” Common sense immediately knows this entails “Jones buttered the toast in the kitchen” and “Jones buttered the toast.” Yet standard textbook predicate logic breaks down here! Davidson’s event-variable trick rescues ordinary entailment by treating an action-sentence like a police file on a single event e, where each adverb adds one more independent clue joined by “AND.”',
          layer3_deepMechanism:
            'In “The Logical Form of Action Sentences” (2001), Davidson diagnoses why naive first-order logic fails: if “buttered” is a 2-place predicate Buttered(Jones, toast), how do we represent “slowly,” “in the bathroom,” and “with a knife”? If we create a brand-new fused predicate “Buttered-slowly-in-bathroom(j, t),” logic cannot deduce Buttered(j, t) from it. If instead we pack extra argument slots onto the verb—Buttered(j, t, manner, place, instrument, time)—we suffer from variable polyadicity, because there is no finite limit to how many adverbs can be appended, and dropping a slot is not a valid rule of predicate logic! Davidson’s breakthrough translates “Jones buttered the toast slowly in the bathroom” as: ∃e (Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e)). Now adverb-dropping entailments follow automatically by standard conjunction elimination (A ∧ B ⊢ A).',
          layer4_dialecticalObjections:
            'Adverbialists (like Romane Clark or Terence Parsons in later debates) and Austinian critics object that not all adverbs behave like simple extensional conjuncts about an event! For instance, “slowly” is relative to a comparison class (a snail moving “quickly” is slower than a cheetah moving “slowly”), and mental/evaluative adverbs like “intentionally,” “clumsily,” or “allegedly” cannot simply attach as Slowly(e) without losing meaning or generating false inferences.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Remember WHY Davidson performs this logical-form exercise—it is NOT mere grammar! His semantic analysis directly underpins his Unit 3 ontology: if our ordinary valid inferences over adverbs REQUIRE quantifying over events (∃e), then events MUST exist in our ontology as particulars (Quinean ontological commitment: “to be is to be the value of a bound variable”).',
          primarySource: 'Davidson, D. (2001). The Logical Form of Action Sentences. In Essays on actions and events.',
          recallAnchor: 'Variable polyadicity solved via ∃e (... ∧ Adverb(e)); adverb-dropping = ∧-elimination; semantic key to ontology.'
        },
        {
          id: 'dse60_u4_c2',
          name: 'Extension and Intension of Action-Words: Opacity Under Intentional Descriptions',
          tier: 'Advanced',
          simpleBasicsHi:
            'Action-sentences में लगने वाले शब्द दो तरह के होते हैं: Extensional modifiers (जिनका सच सिर्फ घटना पर निर्भर करता है, चाहे उसे किसी भी नाम से बुलाएँ) और Intensional modifiers (जैसे ’intentionally’ या ’जानबूझकर’, जो इस पर निर्भर करते हैं कि करने वाले के दिमाग में कौन-सा description था)। Kurosawa की फिल्म Rashomon की तरह, जंगल की एक ही असली घटना अलग-अलग किरदारों के इरादों और descriptions के हिसाब से बिल्कुल अलग दिखाई देती है।',
          simpleDeepHi:
            'अगर Davidson के मुताबिक ’स्विच दबाने’ का event e और ’चोर को अलर्ट करने’ का event e एक ही है, तो ’हॉलवे में’ जैसा extensional adverb दोनों वाक्यों में सच बना रहेगा (referential transparency)। लेकिन ’जानबूझकर’ (intentionally) शब्द Referentially Opaque (intensional) होता है: Jones ने जानबूझकर स्विच दबाया सच है, पर उसने जानबूझकर चोर को अलर्ट किया यह झूठ है।',
          layer1_whatIsIt:
            'Action-words and modifiers split sharply into extensional modifiers (whose truth depends only on the concrete event itself, regardless of how it is described) and intensional modifiers (like “intentionally” or “deliberately”), which depend on the specific description or sense under which the agent acted.',
          layer2_whyItMattersAndAnalogy:
            'Consider Akira Kurosawa’s film Rashomon (highlighted in DSE 60 Tutorial Activities): the same concrete clash in the forest is recounted through radically different descriptions, motives, and intentional framings by the bandit, the wife, the woodcutter, and the samurai’s ghost. In extensional terms (time, place, physical blades), one event occurred; in intensional terms (“murdered intentionally,” “acted in panic,” “defended honor”), changing the description changes the truth-value!',
          layer3_deepMechanism:
            'Suppose Davidson’s coarse-grained identity holds: the event e of Jones flipping the switch IS identical with the event e of Jones alerting the prowler. Place an extensional adverb like “in the hallway” on the sentence: if “Jones flipped the switch in the hallway” is true, then substituting the co-referential event description yields “Jones alerted the prowler in the hallway,” which is ALSO true (save that the switch is in the hallway; even better, “at midnight” applies identically to both). Contrast this with the intensional adverb “intentionally”: “Jones flipped the switch intentionally” is TRUE, yet “Jones alerted the prowler intentionally” is FALSE! Therefore, “intentionally” creates a referentially opaque (intensional) context: it does NOT behave like a flat predicate Intentionally(e) attached to the bare event e, because substituting co-referential descriptions of e fails to preserve truth. Rather, intentionality relates an agent to an event UNDER a specific description (or propositional content).',
          layer4_dialecticalObjections:
            'A fine-grained ontologist (like Goldman) uses this intensional failure to argue against Davidson’s extensional event identity: if “flipping the switch” is intentional and “alerting the prowler” is not, they cannot be the same action! Davidson replies by comparing “Oedipus married Jocasta” (true) vs. “Oedipus knew he married his mother” (false): opacity belongs to the psychological/linguistic context of belief and intention, not to a multiplication of concrete brides or concrete events.',
          layer5_expertFrontierAndTrap:
            'Syllabus Connection Trap: DSE 60’s Learning Outcome 4 explicitly links this semantic puzzle to identity: students must show that “there is no bare quantitative identity of an action externalised from its intention and the adverbial modality”—meaning that while Davidson separates extensional event-identity from intensional descriptions, the practical/moral identity of an action as HUMANLY understood cannot ignore the intentional description and adverbial manner.',
          primarySource: 'Davidson, D. (2001). Logical Form of Action Sentences & Agency; DSE 60 Learning Outcome 4 & Rashomon Tutorial.',
          recallAnchor: 'Extensional adverbs preserve truth under co-referential event substitution; “intentionally” is referentially opaque (intensional).'
        },
        {
          id: 'dse60_u4_c3',
          name: 'Austin’s Plea for Excuses: Justifications, Aberrations, and Ordinary-Language Nuance',
          tier: 'Basic',
          simpleBasicsHi:
            '‘A Plea for Excuses’ (1970) में J. L. Austin कहते हैं कि इंसानी action और जिम्मेदारी को समझने का सबसे बढ़िया तरीका Excuses यानी बहानों का अध्ययन है—ठीक जैसे एक मैकेनिक कार के इंजन को तब सबसे बेहतर समझता है जब कोई खराबी आती है। वे ’Justification’ (काम सही था, पूरी जिम्मेदारी मेरी) और ’Excuse’ (काम गलत था, पर मेरे काबू में नहीं था) में साफ फर्क करते हैं।',
          simpleDeepHi:
            'Austin तीन बुनियादी बातें रखते हैं: (1) Justification बनाम Excuse का फर्क; (2) ’No modification without aberration’—यानी जब हम रोज़मर्रा में ’intentionally’ या ’voluntarily’ जैसे शब्द खासतौर पर जोड़ते हैं, तो आमतौर पर वहाँ कोई गड़बड़ या असामान्य स्थिति हुई होती है, न कि हर सामान्य काम के साथ कोई अंदरूनी मानसिक ठप्पा जुड़ा होता है; और (3) mistake बनाम accident जैसे भाषाई भेद जिम्मेदारी के असली मानदंड उजागर करते हैं।',
          layer1_whatIsIt:
            'In “A Plea for Excuses” (1970), J. L. Austin argues that the best way to understand normal human action and responsibility is to study EXCUSES—the subtle ways actions go wrong—distinguishing excuses from justifications and showing that action-adverbs mark abnormal departures rather than inner mental causes.',
          layer2_whyItMattersAndAnalogy:
            'Just as a mechanic learns how a car engine works best by inspecting breakdowns, Austin thinks philosophers learn far more about agency by examining “by mistake,” “by accident,” “clumsily,” and “inadvertently” than by staring blindly at the abstract word “freedom.” When you accidentally shoot your neighbor’s donkey instead of your own, the difference between “by mistake” and “by accident” exposes an entire map of perception, aim, and responsibility.',
          layer3_deepMechanism:
            'Austin (1970, Philosophical Papers, pp. 175–204) lays out three core pillars: (1) Justification vs. Excuse: In a justification, you admit doing A and accept full responsibility, arguing that doing A was good or permissible in the circumstances (e.g., killing in genuine self-defense). In an excuse, you admit A was bad or wrong, yet deny or mitigate responsibility because you did it unwillingly, unintentionally, by mistake, or under duress. (2) “No modification without aberration”: Ordinary speakers do NOT say “I sat in my chair voluntarily” or “I tied my shoes intentionally” when nothing is amiss. Modifiers like “voluntarily,” “deliberately,” or “intentionally” are only licensed when there is a specific abnormality or suspicion to rule out (e.g., someone thinks you were forced or slipped). Hence, “voluntarily” functions as a “trouser-word”—it is the negative/abnormal contrast (“not by accident,” “not under compulsion”) that wears the trousers and sets the positive meaning! (3) Fine-grained adverbial discrimination: Austin’s famous donkey example separates “by mistake” (you aimed at your neighbor’s donkey thinking it was yours—an error in identification/belief) from “by accident” (you aimed at your own donkey, the gun slipped or the neighbor’s donkey wandered into the line of fire—a mishap in execution).',
          layer4_dialecticalObjections:
            'Traditional theorists and strict Davidsonians object that ordinary English dictionaries are messy and unsystematic: surely whether someone acted “intentionally” reflects a real psychological fact in the agent’s mind, not merely conversational politeness about when to utter an adverb! Austin (and defenders like Grice later) replies that ordinary language encodes centuries of practical human distinctions about agency that clumsy philosophical dichotomies (“free vs. determined,” “voluntary vs. involuntary”) flatten and distort.',
          layer5_expertFrontierAndTrap:
            'Exam Trap: Never swap Austin’s “justification” and “excuse” or his “by mistake” and “by accident.” In a justification, the act itself is defended as right/permissible; in an excuse, the act is conceded to be bad/wrong, while the agent’s culpability is reduced. And in the donkey case, mistake = cognitive misidentification of the target; accident = physical mishap during execution.',
          primarySource: 'Austin, J. L. (1970). A plea for excuses. In Philosophical Papers (pp. 175–204).',
          recallAnchor: 'Justification (act defended) vs. Excuse (act wrong, blame reduced); “no modification without aberration”; mistake vs. accident.'
        }
      ],
      argumentReconstructions: [
        {
          id: 'dse60_u4_a1',
          title: 'Davidson’s Adverb-Dropping Argument for Event Quantification',
          proponent: 'Donald Davidson',
          sourceWork: 'The Logical Form of Action Sentences (2001)',
          premises: [
            'P1: Ordinary action-sentences with adverbial modifiers support valid deductive inferences when adverbs are dropped (e.g., “Jones buttered the toast slowly in the bathroom” ⊢ “Jones buttered the toast”).',
            'P2: Treating each verb-plus-adverb combination as an unanalyzed predicate breaks validity, while adding fixed argument slots for adverbs fails due to variable polyadicity (arbitrarily many modifiers can be added).',
            'P3: Analyzing action-sentences with an existential quantifier over events (∃e) converts each extensional adverbial modifier into an independent conjunct predicate of e: ∃e (Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e)).'
          ],
          bridgeRule: 'Conjunction Elimination (A ∧ B ⊢ A) + Quinean Ontological Commitment',
          conclusion: '⊢ Standard first-order logic validates adverb-dropping inferences only if action-sentences quantify over concrete events (establishing events in our ontology).',
          classicObjection:
            'Intensional adverbs like “intentionally” or “allegedly” fail extensional substitution under co-referential descriptions of e, showing they cannot be modeled as simple conjuncts Intentionally(e).',
          counterReply:
            'Davidson acknowledges that intentionality and belief-modifiers introduce referential opacity—requiring sensitivity to descriptions or propositional attitudes—while maintaining that extensional spatio-temporal and manner adverbs still require existential event quantification.',
          simpleSummaryHi:
            'Davidson दिखाते हैं कि ’Jones ने बाथरूम में धीरे से toast पर butter लगाया’ से ’Jones ने toast पर butter लगाया’ का deductive inference तभी valid बनता है जब हम action-sentences में events के ऊपर existential quantifier (∃e) लगाएँ। हर adverb को verb में जोड़ने या fixed slots बनाने से variable polyadicity की समस्या आती है, जबकि ∃e हर extensional adverb को अलग conjunct बना देता है और conjunction elimination (A ∧ B ⊢ A) काम करता है। ’Intentionally’ जैसे opaque adverbs के objection पर Davidson मानते हैं कि वे description-sensitive होते हैं, पर बाकी extensional modifiers events की ontology साबित करते हैं।',
        },
        {
          id: 'dse60_u4_a2',
          title: 'Austin’s “No Modification Without Aberration” Argument',
          proponent: 'J. L. Austin',
          sourceWork: 'A Plea for Excuses (1970, pp. 175–204)',
          premises: [
            'P1: Philosophers often assume that an adverb like “voluntarily” or “intentionally” names a positive inner mental act present in every normal action.',
            'P2: In ordinary linguistic practice, action-modifiers are applied only when there is an unusual feature, suspicion, or aberration in the context (“no modification without aberration”).',
            'P3: Because “voluntarily” and “intentionally” operate primarily to exclude specific abnormal failures (compulsion, mistake, accident, inadvertence), the negative/excuse-conditions determine their sense rather than a single positive mental state.'
          ],
          bridgeRule: 'Ordinary-Language Pragmatics + Trouser-Word Asymmetry',
          conclusion: '⊢ Action-adverbs do not denote uniform inner mental causes or bare physical properties; understanding human actions requires charting the diverse family of excuses and abnormal cases.',
          classicObjection:
            'Semanticists (following Grice) object that Austin conflates pragmatic conditions for ASSERTING “he did it voluntarily” (conversational relevance) with the semantic TRUTH-CONDITIONS of whether he acted voluntarily.',
          counterReply:
            'Austinians reply that even if “he sat voluntarily” is trivially true when uncoerced, the very content of what makes it true is an open-ended absence of diverse specific aberrations (duress, reflex, hypnosis), not a single uniform mental act of “volition.”',
          simpleSummaryHi:
            'J. L. Austin कहते हैं कि आम बोलचाल में हम ’voluntarily’ या ’intentionally’ जैसे adverbs तभी लगाते हैं जब स्थिति में कुछ अजीब, संदिग्ध या गड़बड़ हो (’no modification without aberration’)। ये शब्द किसी अंदरूनी mental act को नहीं बताते, बल्कि ’trouser-words’ की तरह काम करते हैं—यानी compulsion, mistake या accident जैसी खराबियों को बाहर करने के लिए आते हैं। Gricean semanticists कहते हैं कि यह सिर्फ बोलने की pragmatics है, पर Austinians का जवाब है कि सामान्य ’voluntary’ होने का अर्थ खुद इन्हीं खुली हुई aberrations के न होने से बनता है।',
        }
      ],
      technicalLexicon: [
        {
          term: 'Variable Polyadicity',
          tradition: 'Philosophical Logic & Semantics (Davidson)',
          literalMeaning: 'Varying number of argument places taken by a predicate.',
          technicalMeaning:
            'The logical problem that an action-verb can accept an indefinite number of adverbial modifiers (time, place, instrument, manner), defeating fixed-arity predicate analysis unless events are quantified over.',
          simpleMeaningHi:
            'Variable Polyadicity वह logical अड़चन है कि किसी action-verb के साथ समय, जगह, तरीके के अनगिनत adverbs जुड़ सकते हैं, जिससे fixed-arity predicate टूट जाता है और Davidson ∃e (event quantification) का रास्ता चुनते हैं।',
          contrastTerm: 'Existential Event Quantification (∃e)',
          sourceAnchor: 'Davidson (2001), Logical Form of Action Sentences'
        },
        {
          term: 'Referential Opacity (Intensional Context)',
          tradition: 'Philosophy of Language & Action',
          literalMeaning: 'A context blocking truth-preserving substitution of co-referential expressions.',
          technicalMeaning:
            'The semantic behavior of action-modifiers like “intentionally” or “deliberately,” where replacing one description of an event (“flipped the switch”) with a co-referential description (“alerted the prowler”) can change truth from true to false.',
          simpleMeaningHi:
            'Referential Opacity (Intensional Context) वह भाषाई स्थिति है (जैसे ’intentionally’ के साथ) जहाँ एक ही event का दूसरा सही description रख देने से सच वाक्य झूठ हो सकता है, जबकि extensional context में सत्य-मूल्य (truth-value) नहीं बदलता।',
          contrastTerm: 'Extensional / Referentially Transparent Context',
          sourceAnchor: 'Davidson (2001), Agency & Logical Form of Action Sentences'
        },
        {
          term: 'Justification vs. Excuse',
          tradition: 'Ordinary Language Philosophy (J. L. Austin)',
          literalMeaning: 'Defending an act as right vs. mitigating blame for a wrong act.',
          technicalMeaning:
            'Austin’s fundamental distinction in responsibility: a justification accepts responsibility while claiming the deed was permissible/good; an excuse concedes the deed was wrong/bad while reducing or removing responsibility (via mistake, accident, duress).',
          simpleMeaningHi:
            'Justification vs. Excuse जिम्मेदारी तय करने का Austin का बुनियादी फर्क है: justification में आप काम की जिम्मेदारी लेते हैं और उसे सही ठहराते हैं, जबकि excuse में आप मानते हैं कि काम गलत था पर अपनी गलती या blame कम बताते हैं।',
          contrastTerm: 'Unqualified Culpability / Strict Liability',
          sourceAnchor: 'Austin (1970), A Plea for Excuses, p. 176'
        },
        {
          term: 'Trouser-Word / No Modification Without Aberration',
          tradition: 'Ordinary Language Philosophy (J. L. Austin)',
          literalMeaning: 'The negative term “wears the trousers” in defining the positive modifier.',
          technicalMeaning:
            'Austin’s principle that action-adverbs like “voluntarily” or “deliberately” are meaningfully used only when an abnormality or suspicion is present, taking their definite content from the specific failures (accident, compulsion, mistake) they rule out.',
          simpleMeaningHi:
            'Trouser-Word / No Modification Without Aberration Austin का नियम है कि ’voluntarily’ जैसे शब्द तभी इस्तेमाल होते हैं जब कोई गड़बड़ी या शक हो, और इनका असली अर्थ उन्हीं negative हालात (accident, duress आदि) को बाहर करने से तय होता है।',
          contrastTerm: 'Positive Inner Volition / Uniform Adverbial Predicate',
          sourceAnchor: 'Austin (1970), A Plea for Excuses, pp. 189–192'
        }
      ]
    }
  ],
  assessments: {
    mcqs: [
      {
        id: 'dse60_mcq_1',
        unitNumber: 1,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Primary Reasons (Davidson)',
        sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 3–5',
        stem: 'According to Donald Davidson’s Condition C1 in “Actions, Reasons, and Causes,” what two mental components together constitute a primary reason that rationalizes an action under a given description?',
        stemHi: 'Donald Davidson के “Actions, Reasons, and Causes” में Condition C1 के अनुसार, कौन-से दो मानसिक हिस्से मिलकर एक primary reason बनाते हैं जो किसी description के तहत action को rationalize करता है?',
        options: [
          'A pro-attitude toward actions of a certain kind and a belief that the action is of that kind',
          'A conscious inner act of volition and a strict psychophysical covering law',
          'A bodily reflex impulse and a post-hoc verbal justification to third parties',
          'An external physical stimulus and a purely non-propositional habit'
        ],
        optionsHi: [
          'किसी खास तरह के actions के लिए एक pro-attitude और यह belief कि यह action उसी तरह का है',
          'एक सचेत अंदरूनी act of volition और एक strict psychophysical covering law',
          'एक शारीरिक reflex impulse और दूसरों को दिया गया बाद का मौखिक justification',
          'एक बाहरी physical stimulus और पूरी तरह non-propositional आदत',
        ],
        correctIndex: 0,
        correctExplanation:
          'Davidson defines a primary reason as the pair consisting of (a) a pro-attitude (such as a desire, want, urge, or moral principle) toward actions having a certain property, and (b) a belief of the agent that the action, under a specific description, possesses that property.',
        teachingTakeaway:
          'Neither desire alone nor belief alone rationalizes an action; both a motivational pro-attitude and an instrumental/ascriptive belief are needed.',
        explanationHi:
          'Davidson के हिसाब से primary reason दो चीजों की जोड़ी है: एक pro-attitude (इच्छा, लगाव, नैतिक उसूल) और यह belief कि किया जा रहा action उस description के तहत उसी किस्म का है। सिर्फ desire या सिर्फ belief अकेले action को rationalize नहीं कर सकते—दोनों का साथ होना जरूरी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Volitionalist / Covering-Law Conflation',
            whyTempting:
              'Classical empiricists invoke inner “acts of volition,” and critics mistakenly assume Davidson requires strict psychological laws.',
            refutation:
              'Davidson rejects inner “acts of will” and denies that strict psychological laws exist; singular causal relations require only that SOME physical law holds under some description.'
          },
          2: {
            trapName: 'Counternormative Cynicism / Post-Hoc Rationalization Trap',
            whyTempting:
              'In everyday speech, “rationalization” means making up excuses after an irrational act.',
            refutation:
              'Davidson uses “rationalization” in a technical, non-pejorative sense for genuine reason-explanation, and he explicitly excludes mere reflexes.'
          },
          3: {
            trapName: 'Behaviorist Stimulus-Response Reduction',
            whyTempting:
              'Skinnerian or stimulus-response models reduce behavior to external stimuli and habits without intentional attitudes.',
            refutation:
              'Davidson’s causalism is thoroughly intentionalist: primary reasons are propositional attitudes (beliefs and pro-attitudes), not bare reflexes.'
          }
        }
      },
      {
        id: 'dse60_mcq_2',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Reply to the Logical Connection Argument',
        sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 13–15',
        stem: 'How does Davidson refute the neo-Wittgensteinian Logical Connection Argument (which claims reasons cannot be causes because causes and effects must be logically independent, whereas a desire and its action are conceptually linked)?',
        stemHi: 'Davidson neo-Wittgensteinian के Logical Connection Argument (कि reasons causes नहीं हो सकते क्योंकि cause और effect logically स्वतंत्र होने चाहिए, जबकि desire और action में conceptual रिश्ता है) का खंडन कैसे करते हैं?',
        options: [
          'He denies that any conceptual or logical links exist between descriptions of desires and descriptions of actions.',
          'He argues that causality is an extensional relation between concrete events regardless of how they are described, whereas logical connections hold only between descriptions.',
          'He abandons Hume’s view of causation and redefines causes as non-empirical teleological rules.',
          'He concedes that reasons are not efficient causes and retreats to a purely descriptive account.'
        ],
        optionsHi: [
          'वे इस बात से इनकार करते हैं कि desires के descriptions और actions के descriptions के बीच कोई conceptual या logical रिश्ता होता है।',
          'वे तर्क देते हैं कि causation दुनिया की ठोस events के बीच extensional रिश्ता है चाहे उनका वर्णन कैसे भी हो, जबकि logical रिश्ते सिर्फ descriptions के बीच होते हैं।',
          'वे Hume के causation वाले विचार को छोड़ देते हैं और causes को non-empirical teleological नियम मान लेते हैं।',
          'वे मान लेते हैं कि reasons efficient causes नहीं हैं और पूरी तरह descriptive नजरिए पर लौट जाते हैं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Davidson grants that “wanting to turn on the light” and “turning on the light” are conceptually related as descriptions, but shows that causation holds between EVENTS in the world, not between descriptions. Just as “the cause of B caused B” is analytically true without threatening genuine causation between the underlying events, conceptual ties between reason-descriptions and action-descriptions do not bar causal relations between them.',
        teachingTakeaway:
          'Never confuse a relation between linguistic descriptions (analytic/logical) with a relation between concrete events (causal/extensional).',
        explanationHi:
          'Davidson मानते हैं कि ’light जलाने की इच्छा’ और ’light जलाना’ descriptions के तौर पर आपस में जुड़े हैं, लेकिन causation भाषा के descriptions के बीच नहीं बल्कि दुनिया की concrete events के बीच होता है। इसलिए linguistic या logical रिश्तों को events के बीच के causal रिश्ते से कभी नहीं मिलाना चाहिए।',
        distractorAnalysis: {
          0: {
            trapName: 'Over-Denial of Conceptual Ties',
            whyTempting:
              'It sounds like the most direct defense against Melden is simply to deny any conceptual link.',
            refutation:
              'Davidson actually concedes that our descriptions of desires often refer to the very actions they aim at; his genius is showing why that linguistic fact is harmless to causalism.'
          },
          2: {
            trapName: 'Anti-Humean Teleological Retreat',
            whyTempting:
              'Glock and Tanney contrast Humean causation with teleological/normative explanation.',
            refutation:
              'Davidson defends standard event-causation (with singular causal statements entailing strict laws under some description), rather than replacing causation with teleological rules.'
          },
          3: {
            trapName: 'Inversion of Davidson’s Central Thesis',
            whyTempting:
              'The mid-century orthodoxy held that reasons only redescribe rather than cause.',
            refutation:
              'Davidson’s entire paper argues AGAINST that non-causal orthodoxy by defending Condition C2: primary reasons ARE causes.'
          }
        }
      },
      {
        id: 'dse60_mcq_3',
        unitNumber: 1,
        tier: 'Intermediate',
        questionType: 'Assertion-Reason',
        topic: 'Basic Actions (Danto)',
        sourceAnchor: 'Danto (1963), What We Can Do, Journal of Philosophy 60',
        stem: 'Assertion [A]: According to Arthur Danto, if an agent performs any mediated (non-basic) actions, there must exist basic actions performed directly without performing any prior action. Reason [R]: If every action had to be performed by performing a distinct antecedent action, an agent would face a vicious infinite regress and could never initiate any action.',
        stemHi: 'Assertion [A]: Arthur Danto के अनुसार, अगर कोई agent कोई भी mediated (non-basic) action करता है, तो कुछ ऐसे basic actions जरूर होने चाहिए जो बिना किसी पिछले action के सीधे किए जाते हैं। Reason [R]: अगर हर action किसी अलग पिछले action के जरिए ही किया जाए, तो agent एक vicious infinite regress में फँस जाएगा और कभी कोई action शुरू ही नहीं कर पाएगा।',
        options: [
          '[A] is true, but [R] is false because Danto relies on neurophysiological muscle-twitching rather than a regress argument.',
          '[A] is false, because Danto holds that every bodily movement is mediated by a prior mental volition.',
          'Both [A] and [R] are true, and [R] is the exact philosophical justification for [A].',
          '[A] is false and [R] is true, since basic actions are impossible if bodily actions are divisible in time.'
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है क्योंकि Danto regress argument के बजाय neurophysiological muscle-twitching पर निर्भर करते हैं।',
          '[A] गलत है, क्योंकि Danto मानते हैं कि हर शारीरिक movement किसी पहले के mental volition के जरिए होता है।',
          '[A] और [R] दोनों सही हैं, और [R] [A] का सटीक दार्शनिक justification है।',
          '[A] गलत है और [R] सही है, क्योंकि अगर शारीरिक actions समय में बँट सकते हैं तो basic actions असंभव हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'In “What We Can Do” (1963), Danto establishes basic actions via an explicit regress argument: performing B by performing A cannot iterate infinitely backward for a finite agent, so teleological “by-chains” must terminate in unmediated basic actions.',
        teachingTakeaway:
          'Danto’s basic actions are defined structurally as the regress-stopping base of “doing B by doing A,” not as inner mental volitions.',
        explanationHi:
          '“What We Can Do” (1963) में Danto साफ regress argument से basic actions साबित करते हैं: एक सीमित इंसान ’A करके B करना’ की कड़ी को अनंत पीछे तक नहीं ले जा सकता, इसलिए यह श्रृंखला सीधे किए जाने वाले basic actions पर रुकती है। ध्यान रहे कि Danto के basic actions कोई अंदरूनी mental volitions नहीं बल्कि सीधे शारीरिक काम होते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Sub-Personal Reduction Trap',
            whyTempting:
              'Students recall that muscle contractions precede arm-raising biologically.',
            refutation:
              'Muscle contractions are sub-personal physiological causes, not prior ACTIONS performed by the agent; Danto explicitly uses the regress of actions.'
          },
          1: {
            trapName: 'Volitionalist Inversion',
            whyTempting:
              'Traditional empiricism treats inner volition as the first step of every action.',
            refutation:
              'Danto explicitly rejects antecedent mental volitions because treating “willing” as a prior action simply restarts the regress.'
          },
          3: {
            trapName: 'Zeno-Style Divisibility Confusion',
            whyTempting:
              'Temporal intervals of movement are infinitely divisible geometrically.',
            refutation:
              'Temporal divisibility of a continuous movement does not divide it into distinct intentional means-actions; [A] is Danto’s core positive thesis.'
          }
        }
      },
      {
        id: 'dse60_mcq_4',
        unitNumber: 1,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Critiques of Causalism (Tanney & Glock)',
        sourceAnchor: 'Tanney (1995), Why Reasons May Not Be Causes; Glock (2014), Reasons for Action',
        stem: 'Consider the following claims regarding anti-causalist critiques of Davidson:\nI. Julia Tanney challenges Davidson’s “because” argument by arguing that rationalizing “because” places an action in a normative/intelligible context rather than proving Humean efficient causation.\nII. Deviant causal chains (such as Davidson’s nervous climber) show that having a primary reason that causes the bodily outcome is still insufficient for intentional action.\nIII. H.-J. Glock defends a neo-Wittgensteinian view in which reasons for action are normative considerations or facts speaking in favor of acting, rather than internal mental events pushing muscles.\nWhich of the statements above are accurate?',
        stemHi: 'Davidson के खिलाफ anti-causalist आलोचनाओं के बारे में इन कथनों पर विचार करें:\nI. Julia Tanney Davidson के “because” argument को चुनौती देती हैं कि rationalizing “because” action को एक normative और समझ में आने वाले संदर्भ में रखता है, न कि Humean efficient causation साबित करता है।\nII. Deviant causal chains (जैसे Davidson का घबराया हुआ पर्वतारोही) दिखाती हैं कि primary reason का होना और उससे bodily परिणाम निकलना भी intentional action के लिए काफी नहीं है।\nIII. H.-J. Glock एक neo-Wittgensteinian नजरिया रखते हैं जिसमें reasons मांसपेशियों को धक्का देने वाली अंदरूनी मानसिक घटनाएँ नहीं, बल्कि काम के पक्ष में बोलने वाले normative तथ्य या विचार हैं।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I and II only',
          'II and III only',
          'I only',
          'I, II, and III'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I',
          'I, II और III सभी',
        ],
        correctIndex: 3,
        correctExplanation:
          'All three statements accurately capture the core anti-causalist arguments in the Unit 1 readings: Tanney (1995) critiques Davidson’s causal reading of “because,” deviant causal chains expose the insufficiency of primary-reason causation, and Glock (2014) distinguishes normative/fact-based reasons for action from efficient causes.',
        teachingTakeaway:
          'Anti-causalists combine two attacks: deviant causal chains (causalism is insufficient) and normativity/grammar (rational “because” is not mechanical causation).',
        explanationHi:
          'तीनों कथन Unit 1 के anti-causalist तर्कों को सटीक तरीके से रखते हैं: Tanney (1995) ’because’ की causal व्याख्या को रोकती हैं, deviant causal chains दिखाती हैं कि causalism पर्याप्त नहीं है, और Glock (2014) reasons को अंदरूनी मानसिक धक्कों के बजाय normative विचार मानते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Omission of Glock’s Normative Realism',
            whyTempting:
              'Students may associate reasons exclusively with mental states even when reading Glock.',
            refutation:
              'Glock (2014) specifically insists on the normative character of reasons as considerations/facts rather than inner causal pushes, making III accurate.'
          },
          1: {
            trapName: 'Omission of Tanney’s Core Critique',
            whyTempting:
              'The climber example is more famous than Tanney’s grammatical critique of “because.”',
            refutation:
              'Tanney (1995) directly targets Davidson’s central “because” argument for C2, making I essential.'
          },
          2: {
            trapName: 'Partial Recognition Trap',
            whyTempting:
              'Focusing solely on Tanney leaves out the other two foundational Unit 1 points.',
            refutation:
              'Deviant causal chains (II) and Glock’s normative analysis (III) are both squarely supported by the prescribed Unit 1 literature.'
          }
        }
      },
      {
        id: 'dse60_mcq_5',
        unitNumber: 1,
        tier: 'Expert',
        questionType: 'Formal-Logic',
        topic: 'Davidson’s “Because” Gap',
        sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 9–11',
        stem: 'Let R be a primary reason (Pro-Attitude + Belief) that rationalizes action A under description d for agent S. Which formal contrast captures Davidson’s central objection against purely non-causal rationalization accounts?',
        stemHi: 'मान लीजिए R एक primary reason (Pro-Attitude + Belief) है जो agent S के लिए description d के तहत action A को rationalize करता है। कौन-सा formal अंतर purely non-causal rationalization accounts के खिलाफ Davidson के मुख्य objection को पकड़ता है?',
        options: [
          'Non-causal accounts capture only (Has(S, R) ∧ Rationalizes(R, A, d) ∧ Does(S, A)), which fails to entail (DoesBecause(S, A, R)) unless Caused(R, A) holds.',
          'Non-causal accounts require (□(Has(S, R) → Does(S, A))), whereas Davidson demands (◇(Does(S, A) ∧ ¬Has(S, R))).',
          'Davidson proves (Rationalizes(R, A, d) ↔ ∃L (StrictPsychologicalLaw(L) ∧ Subsumes(L, R, A))).',
          'Davidson reduces (DoesBecause(S, A, R)) entirely to (R ≠ A ∧ FollowsTemporally(A, R)).'
        ],
        optionsHi: [
          'Non-causal accounts सिर्फ (Has(S, R) ∧ Rationalizes(R, A, d) ∧ Does(S, A)) दिखाते हैं, जिससे (DoesBecause(S, A, R)) तब तक नहीं निकलता जब तक Caused(R, A) सच न हो।',
          'Non-causal accounts को (□(Has(S, R) → Does(S, A))) चाहिए, जबकि Davidson (◇(Does(S, A) ∧ ¬Has(S, R))) की माँग करते हैं।',
          'Davidson साबित करते हैं कि (Rationalizes(R, A, d) ↔ ∃L (StrictPsychologicalLaw(L) ∧ Subsumes(L, R, A)))।',
          'Davidson (DoesBecause(S, A, R)) को पूरी तरह (R ≠ A ∧ FollowsTemporally(A, R)) में बदल देते हैं।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Davidson’s “because” argument points out that an agent can simultaneously have a rationalizing reason R and perform action A while NOT doing A because of R. Adding mere conjunction of Has(S, R), Rationalizes(R, A, d), and Does(S, A) leaves the explanatory “because” unaccounted for; Davidson supplies Caused(R, A) to bridge the gap.',
        teachingTakeaway:
          'Having a good reason + doing the matching act ≠ acting FOR that reason; Davidson bridges that logical gap with causation.',
        explanationHi:
          'Davidson का ’because’ argument यही बताता है कि किसी के पास सही reason R हो और वह action A भी करे, फिर भी जरूरी नहीं कि उसने A उसी R की वजह से किया हो। इस फर्क को भरने के लिए सिर्फ साथ-साथ होना काफी नहीं, बल्कि R का A का cause होना (Caused(R, A)) जरूरी है।',
        distractorAnalysis: {
          1: {
            trapName: 'Modal Necessity Misattribution',
            whyTempting:
              'Anti-causalists discuss conceptual connections, which students sometimes mistranslate into modal necessity □.',
            refutation:
              'Non-causalists do NOT claim that having a reason necessitates acting (akrasia and refraining exist), nor is mere possibility of unreasoned action Davidson’s “because” argument.'
          },
          2: {
            trapName: 'Strict Psychological Law Fallacy',
            whyTempting:
              'Students think every causalist endorses strict psychophysical laws.',
            refutation:
              'Davidson explicitly rejects strict psychological laws (anomalous monism); laws exist only under physical descriptions.'
          },
          3: {
            trapName: 'Humean Constant-Conjunction Caricature',
            whyTempting:
              'Temporal succession after a reason looks superficially like causation.',
            refutation:
              'Mere temporal sequence (post hoc) does not make R the operative reason—an agent can have R before A yet act because of a totally different reason R*.'
          }
        }
      },
      {
        id: 'dse60_mcq_6',
        unitNumber: 2,
        tier: 'Basic',
        questionType: 'Primary-Text',
        topic: 'The Subtraction Question (PI §621)',
        sourceAnchor: 'Wittgenstein (1991), Philosophical Investigations, §621',
        stem: 'In Philosophical Investigations §621, Wittgenstein asks: “What is left over if I subtract the fact that my arm goes up from the fact that I raise my arm?” What is the intended philosophical upshot of this question?',
        stemHi: 'Philosophical Investigations §621 में Wittgenstein पूछते हैं: “अगर मैं इस तथ्य में से कि मैं अपना हाथ उठाता हूँ, इस तथ्य को घटा दूँ कि मेरा हाथ ऊपर जाता है, तो क्या बचता है?” इस सवाल का असली दार्शनिक निचोड़ क्या है?',
        options: [
          'The remainder is a faint kinaesthetic sensation or feeling of innervation that causes the arm to move.',
          'There is no hidden inner mental event (“act of will”) left over as a causal trigger; the difference lies in the surrounding circumstances, non-surprise, and rule-governed practices.',
          'Nothing whatsoever differentiates the two facts, proving that voluntary actions reduce to physical reflexes.',
          'The remainder is a Davidsonian primary reason stored as a brain state causing the movement.'
        ],
        optionsHi: [
          'बची हुई चीज़ एक हल्की kinaesthetic sensation या feeling of innervation है जो हाथ को हिलाती है।',
          'causal trigger के तौर पर कोई छुपा हुआ अंदरूनी mental event (“act of will”) नहीं बचता; फर्क आसपास के हालात, हैरानी न होने (non-surprise) और rule-governed व्यवहार में है।',
          'दोनों तथ्यों में कुछ भी अलग नहीं है, जिससे साबित होता है कि voluntary actions सिर्फ physical reflexes हैं।',
          'बची हुई चीज़ दिमाग में जमा एक Davidsonian primary reason है जो हरकत पैदा करती है।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Wittgenstein’s §621 question diagnoses our temptation to invent a ghostly inner remainder (like James’s kinaesthetic feeling or an empiricist act of willing). His non-causal upshot across §§611–628 is that voluntary action is distinguished not by an occult inner ingredient inside the head, but by context, lack of observation/surprise, and agential practices.',
        teachingTakeaway:
          '§621 is a therapeutic question exposing the myth of the inner volitional push—without collapsing into behaviorism.',
        explanationHi:
          '§621 का यह सवाल हमारी उस आदत को उजागर करता है जिसमें हम एक भूतिया अंदरूनी धक्के (जैसे James की kinaesthetic feeling या act of will) की कल्पना कर लेते हैं। Wittgenstein behaviorism में गिरे बिना दिखाते हैं कि voluntary action की पहचान किसी अंदरूनी ट्रिगर से नहीं, बल्कि उसके हालात और अभ्यास से होती है।',
        distractorAnalysis: {
          0: {
            trapName: 'William James’s Innervation Trap',
            whyTempting:
              'Wittgenstein explicitly discusses kinaesthetic feelings in §§621–625, so students may think he endorses them.',
            refutation:
              'Wittgenstein raises kinaesthetic sensations specifically to REFUTE the idea that feeling a sensation makes an arm-movement voluntary.'
          },
          2: {
            trapName: 'Crude Behaviorist Misreading',
            whyTempting:
              'When Wittgenstein rejects inner mental pushes, careless readers assume he equates “I raise my arm” with “my arm goes up.”',
            refutation:
              'Wittgenstein clearly maintains a grammatical difference between raising one’s arm and one’s arm rising—he denies only that the difference is a private inner causal episode.'
          },
          3: {
            trapName: 'Anachronistic Davidsonian Projection',
            whyTempting:
              'Davidson’s causalism dominates later action theory.',
            refutation:
              'Wittgenstein rejects internal causal-mental triggers altogether; projecting Davidson onto PI §621 misses Unit 2’s non-causal turn.'
          }
        }
      },
      {
        id: 'dse60_mcq_7',
        unitNumber: 2,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'Wittgenstein on Intention (PI §§629–660)',
        sourceAnchor: 'Wittgenstein (1991), Philosophical Investigations, §§629–660',
        stem: 'Why does Wittgenstein remark in Philosophical Investigations that “if the technique of the game of chess did not exist, I could not intend to play a game of chess” (and compare intention’s natural expression to a cat stalking a bird)?',
        stemHi: 'Wittgenstein Philosophical Investigations में यह क्यों कहते हैं कि “अगर chess खेलने की technique मौजूद न होती, तो मैं chess खेलने का इरादा (intend) नहीं कर सकता था” (और इरादे की स्वाभाविक अभिव्यक्ति की तुलना पक्षी को ताकती बिल्ली से करते हैं)?',
        options: [
          'Because intentions are non-existent unless the agent physically completes the intended action.',
          'Because only trained chess players possess the biological brain organ required for forming intentions.',
          'Because an intention is not a self-standing private mental picture or inner process, but is grammatically embedded in human customs, institutions, and concrete situations.',
          'Because intending is an inductive prediction formed by observing one’s own past habits.'
        ],
        optionsHi: [
          'क्योंकि जब तक agent सोचा हुआ काम शारीरिक रूप से पूरा न कर ले, तब तक intentions का कोई वजूद नहीं होता।',
          'क्योंकि सिर्फ प्रशिक्षित chess खिलाड़ियों के पास ही intentions बनाने वाला जैविक brain organ होता है।',
          'क्योंकि intention कोई अपने आप में खड़ी निजी मानसिक तस्वीर या अंदरूनी प्रक्रिया नहीं है, बल्कि यह मानवीय रिवाजों, संस्थाओं और ठोस हालात में grammatically जड़ी होती है।',
          'क्योंकि intending अपनी पुरानी आदतों को देखकर लगाया गया एक inductive अनुमान है।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Across PI §§629–660 (and §337), Wittgenstein shows that an intention gets its determinate identity from its public surroundings, shared practices, and institutional techniques—not from a fleeting inner snapshot or hidden causal state inside consciousness.',
        teachingTakeaway:
          'Intention is embedded in situations, customs, and institutions; first-person avowals of intention are non-observational expressions, not inward snapshots.',
        explanationHi:
          'PI §§629–660 और §337 में Wittgenstein दिखाते हैं कि किसी इरादे को उसकी पहचान सार्वजनिक हालात, साझा अभ्यास और संस्थाओं (जैसे chess के नियम) से मिलती है, न कि दिमाग के अंदर किसी गुप्त तस्वीर या causal state से। इसीलिए first-person में इरादा जताना कोई अंदरूनी अवलोकन नहीं, बल्कि सीधी अभिव्यक्ति है।',
        distractorAnalysis: {
          0: {
            trapName: 'Actualist Reduction Trap',
            whyTempting:
              'Rejecting inner snapshots might sound like denying unfulfilled intentions.',
            refutation:
              'Wittgenstein explicitly analyzes interrupted intentions (“I was going to say...”, §§633–638), explaining them via contextual readiness and linguistic mastery rather than physical completion.'
          },
          1: {
            trapName: 'Neuro-Biological Literalism',
            whyTempting:
              'Modern cognitive science discusses neural correlates of skill.',
            refutation:
              'Wittgenstein’s point is conceptual/grammatical (about institutional rules giving sense to “intending to play chess”), not a claim about brain anatomy.'
          },
          3: {
            trapName: 'Observational Self-Knowledge Trap',
            whyTempting:
              'Third-person ascription often relies on observing someone’s behavior.',
            refutation:
              'Wittgenstein stresses that in the first-person (“I intend to...”), I do NOT observe my own behavior and predict what I will do.'
          }
        }
      },
      {
        id: 'dse60_mcq_8',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Assertion-Reason',
        topic: 'Beliefs and Moore’s Paradox (PI §§571–594, Part II)',
        sourceAnchor: 'Wittgenstein (1991), Philosophical Investigations, §§571–594, Part II pp. 190–229',
        stem: 'Assertion [A]: Wittgenstein argues via Moore’s Paradox (“It is raining, but I do not believe it is”) that believing is not simply a continuous inner feeling or introspectible mental state on a par with a toothache. Reason [R]: First-person present-tense belief avowals (“I believe p”) function assertorically toward p rather than reporting an observation about one’s own inner psychological state, creating an asymmetry with third-person descriptions (“He believes p”).',
        stemHi: 'Assertion [A]: Wittgenstein Moore’s Paradox (“बारिश हो रही है, पर मैं यह नहीं मानता”) के जरिए तर्क देते हैं कि विश्वास करना (believing) दाँत दर्द जैसा कोई लगातार चलने वाला अंदरूनी अहसास या introspectible mental state नहीं है। Reason [R]: First-person वर्तमान काल के belief बयान (“I believe p”) अपने अंदरूनी मन की जांच की रिपोर्ट देने के बजाय सीधे p के पक्ष में assertoric काम करते हैं, जिससे third-person वर्णन (“He believes p”) से एक asymmetry बनती है।',
        options: [
          '[A] is true, but [R] is false because Wittgenstein insists first-person and third-person uses of “believe” obey identical observational criteria.',
          '[A] is false, because Wittgenstein defends Moore’s sentence as a logically sound introspective report.',
          '[A] is false and [R] is true, since Wittgenstein treats believing as an inner causal mechanism.',
          'Both [A] and [R] are true, and [R] accurately explains the grammatical asymmetry exposed by [A].'
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है क्योंकि Wittgenstein जोर देते हैं कि “believe” के first-person और third-person उपयोग एक ही observational मानदंड मानते हैं।',
          '[A] गलत है, क्योंकि Wittgenstein Moore के वाक्य को एक तार्किक रूप से सही introspective रिपोर्ट मानते हैं।',
          '[A] गलत है और [R] सही है, क्योंकि Wittgenstein believing को एक अंदरूनी causal mechanism मानते हैं।',
          '[A] और [R] दोनों सही हैं, और [R] [A] से उजागर होने वाली grammatical asymmetry को सटीक समझाता है।',
        ],
        correctIndex: 3,
        correctExplanation:
          'In PI §§571–594 and Part II (pp. 190–229), Wittgenstein examines believing/expecting and Moore’s Paradox to show that “I believe p” works much like asserting p itself (expressive/assertoric commitment), unlike “He believes p” (describing another’s disposition/conduct). This grammatical asymmetry undermines treating belief as a uniform private inner state observed introspectively.',
        teachingTakeaway:
          'Moore’s Paradox is coherent in the third person (“It is raining, though he doesn’t believe it”) yet absurd in the first person, proving “I believe p” is not a mere self-report.',
        explanationHi:
          'PI §§571–594 और Part II में Wittgenstein Moore’s Paradox के जरिए दिखाते हैं कि ’I believe p’ बोलना लगभग p को ही assert करने जैसा है, न कि अपने मन के किसी हिस्से को देखकर खबर देना। Third-person में ’बारिश हो रही है पर वह नहीं मानता’ बिल्कुल ठीक है, पर first-person में बेतुका—यही फर्क [R] समझाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Symmetry Illusion',
            whyTempting:
              'Grammatically, “I believe p” and “He believes p” differ only in pronoun.',
            refutation:
              'Wittgenstein’s central insight is precisely the grammatical ASYMMETRY between first-person avowal and third-person observation.'
          },
          1: {
            trapName: 'Pure Formal-Consistency Confusion',
            whyTempting:
              'Strictly speaking, “p ∧ ¬Bel(S, p)” is not a formal logical contradiction.',
            refutation:
              'Wittgenstein highlights that although it is not a formal truth-functional contradiction, it is pragmatically/assertorically absurd in first-person speech, revealing the grammar of belief.'
          },
          2: {
            trapName: 'Inner-Mechanism Misreading',
            whyTempting:
              'Causalists view beliefs as internal states causing behavior.',
            refutation:
              'Wittgenstein explicitly dismantles the view of belief as an inner state/feeling analogous to physical mechanisms or toothaches.'
          }
        }
      },
      {
        id: 'dse60_mcq_9',
        unitNumber: 2,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Cause, Intuitive Awareness, and Freedom of Will',
        sourceAnchor: 'Wittgenstein (1976), Cause and Effect; Wittgenstein (1993), On the Freedom of Will',
        stem: 'Evaluate the following statements about Wittgenstein’s Cause and Effect (1976) and On the Freedom of Will (1993):\nI. In Cause and Effect, Wittgenstein points to primitive, non-inductive “intuitive” causal reactions (such as immediately looking toward what hit us) as the prototype of our concept of cause.\nII. In On the Freedom of Will, Wittgenstein argues that both determinism (viewing natural laws as forcing agents) and indeterminism (equating freedom with uncaused chance) suffer from grammatical confusion.\nIII. Wittgenstein concludes in Cause and Effect that giving a reason for an action is identical to forming an inductive hypothesis about brain mechanisms.\nWhich of the above statements are correct?',
        stemHi: 'Wittgenstein के Cause and Effect (1976) और On the Freedom of Will (1993) के बारे में इन कथनों का मूल्यांकन करें:\nI. Cause and Effect में Wittgenstein आदिम, बिना अनुमान वाले “intuitive” causal रिएक्शन्स (जैसे चोट लगने पर तुरंत उस तरफ देखना) को हमारे cause के विचार की बुनियाद बताते हैं।\nII. On the Freedom of Will में Wittgenstein तर्क देते हैं कि determinism (प्राकृतिक नियमों को जबरदस्ती करने वाला मानना) और indeterminism (आजादी को बिना कारण के तुक्के जैसा मानना) दोनों grammatical confusion के शिकार हैं।\nIII. Wittgenstein Cause and Effect में निष्कर्ष निकालते हैं कि किसी action का reason देना दिमाग की प्रक्रियाओं के बारे में inductive hypothesis बनाने जैसा ही है।\nइनमें से कौन-से कथन सही हैं?',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Statements I and II accurately summarize Wittgenstein’s two essays: our causal language-game originates in primitive non-inductive reactions rather than pure Humean induction (I), and the free-will/determinism impasse mistakes descriptive physical regularities for compulsion while mistaking randomness for freedom (II). Statement III is false: Wittgenstein sharply contrasts giving a reason (non-inductive, normative) with causal/inductive hypotheses.',
        teachingTakeaway:
          'Wittgenstein recovers primitive causal reactions in Cause and Effect while keeping reasons distinct from causal hypotheses, and dissolves determinism vs. indeterminism as a category error.',
        explanationHi:
          'कथन I और II बिल्कुल सही हैं: Wittgenstein हमारे causal language-game की जड़ आदिम स्वाभाविक प्रतिक्रियाओं में देखते हैं और determinism बनाम indeterminism की बहस को category confusion मानकर सुलझाते हैं। कथन III गलत है क्योंकि वे reasons देने को empirical या inductive causal hypotheses से साफ अलग रखते हैं।',
        distractorAnalysis: {
          1: {
            trapName: 'Conflation of Reason and Inductive Hypothesis',
            whyTempting:
              'Davidsonians assimilate reasons to causes, making III look plausible.',
            refutation:
              'For Wittgenstein, an agent does NOT discover her own reason by inductive observation or brain-hypotheses; III directly contradicts his position.'
          },
          2: {
            trapName: 'Overlooking the Free-Will Dissolution + Accepting III',
            whyTempting:
              'Partial reading of Cause and Effect without On the Freedom of Will.',
            refutation:
              'II is the central thesis of On the Freedom of Will (1993), whereas III is false.'
          },
          3: {
            trapName: 'Unfiltered Inclusion Trap',
            whyTempting:
              'All three statements contain Wittgensteinian vocabulary.',
            refutation:
              'Statement III flips Wittgenstein’s crucial reason/cause boundary upside down.'
          }
        }
      },
      {
        id: 'dse60_mcq_10',
        unitNumber: 2,
        tier: 'Expert',
        questionType: 'Conceptual',
        topic: 'Wittgenstein vs. Davidson (Scott 1996; Verheggen 2017)',
        sourceAnchor: 'Scott (1996), Wittgenstein’s Philosophy of Action; Verheggen (2017), Ch. 1',
        stem: 'According to contemporary interpretations such as Michael Scott (1996) and Claudine Verheggen (2017, Ch. 1), where do Wittgenstein and Davidson genuinely agree, and where do they irreconcilably diverge?',
        stemHi: 'Michael Scott (1996) और Claudine Verheggen (2017, Ch. 1) जैसी समकालीन व्याख्याओं के अनुसार, Wittgenstein और Davidson कहाँ सचमुच सहमत हैं और कहाँ बुनियादी रूप से अलग हो जाते हैं?',
        options: [
          'Both endorse Cartesian inner volitions, but diverge on whether physical laws govern muscles.',
          'Both reject Cartesian inner objects and naive behaviorism, yet diverge on whether rational action-explanation is fundamentally causal-nomological (Davidson) or grammatical-normative and non-causal (Wittgenstein).',
          'Both treat intentions as unrepeatable physical event-particulars, yet diverge on whether Austin’s excuses apply to animals.',
          'Both adopt strict Humean skepticism about causation, yet diverge on whether chess rules are innate.'
        ],
        optionsHi: [
          'दोनों Cartesian inner volitions का समर्थन करते हैं, पर इस पर अलग हैं कि क्या physical laws मांसपेशियों को चलाते हैं।',
          'दोनों Cartesian inner objects और सीधे-सादे behaviorism को खारिज करते हैं, पर इस पर अलग हैं कि rational action-explanation मूल रूप से causal-nomological है (Davidson) या grammatical-normative और non-causal (Wittgenstein)।',
          'दोनों intentions को न दोहराए जाने वाले physical event-particulars मानते हैं, पर इस पर अलग हैं कि Austin के excuses जानवरों पर लागू होते हैं या नहीं।',
          'दोनों causation के बारे में कट्टर Humean संदेहवाद अपनाते हैं, पर इस पर अलग हैं कि chess के नियम जन्मजात हैं या नहीं।',
        ],
        correctIndex: 1,
        correctExplanation:
          'As Verheggen (2017, Ch. 1) and Scott (1996) demonstrate, Wittgenstein and Davidson share a profound anti-Cartesian heritage (rejecting ghostly inner objects, private mental pushes, and reductive behaviorism), yet divide sharply on explanation: Davidson insists rationalizing explanation is causal and integrated into a single physical-monist causal order, while Wittgenstein keeps reasons and causes in distinct, non-reducible grammatical spaces.',
        teachingTakeaway:
          'Anti-Cartesianism unites Wittgenstein and Davidson; causalism vs. non-causal grammatical normativity divides them.',
        explanationHi:
          'Verheggen (2017) और Scott (1996) दिखाते हैं कि Wittgenstein और Davidson दोनों anti-Cartesian हैं—वे न तो भूतिया अंदरूनी मन की चीजें मानते हैं और न ही कच्चा behaviorism। लेकिन असली टकराव explanation के तरीके पर है: Davidson उसे causal मानते हैं, जबकि Wittgenstein उसे non-causal और grammatical-normative मानते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Cartesian Attribution Trap',
            whyTempting:
              'Both philosophers discuss inner attitudes like beliefs and desires.',
            refutation:
              'Both Wittgenstein and Davidson vigorously REJECT Cartesian inner theater objects and occult acts of willing.'
          },
          2: {
            trapName: 'Ontology-Transfer Trap',
            whyTempting:
              'Davidson does treat actions as event-particulars in Unit 3.',
            refutation:
              'Wittgenstein does not construct a systematic Davidsonian event-particular ontology, nor is Austin on animals the fault line between them.'
          },
          3: {
            trapName: 'Humean Skepticism Distortion',
            whyTempting:
              'Hume is discussed in connection with the Logical Connection Argument and Cause and Effect.',
            refutation:
              'Neither Davidson (who affirms real singular causation) nor Wittgenstein (who grounds causation in primitive reactions) is a Humean skeptic.'
          }
        }
      },
      {
        id: 'dse60_mcq_11',
        unitNumber: 3,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Actions as Coarse-Grained Particulars (Davidson)',
        sourceAnchor: 'Davidson (2001), Events as Particulars',
        stem: 'In Davidson’s ontology of “Events as Particulars,” what is the relationship between Jones’s flipping the switch, turning on the light, and alerting the prowler?',
        stemHi: 'Davidson की “Events as Particulars” वाली ontology में, Jones के switch दबाने, light जलाने और चोर (prowler) को सतर्क करने के बीच क्या संबंध है?',
        options: [
          'They are three distinct abstract universals instantiated sequentially in Jones’s mind.',
          'They are three numerically separate concrete events ordered by level-generation.',
          'They are one and the same concrete, dated event-particular referred to under three different descriptions based on its causal consequences.',
          'Only flipping the switch is an action; turning on the light and alerting the prowler are propositions, not events.'
        ],
        optionsHi: [
          'ये तीन अलग-अलग abstract universals हैं जो Jones के मन में एक के बाद एक घटित होते हैं।',
          'ये तीन संख्यात्मक रूप से अलग concrete events हैं जो level-generation के क्रम में जुड़े हैं।',
          'ये एक ही concrete, dated event-particular है जिसे उसके causal परिणामों के आधार पर तीन अलग descriptions से पुकारा गया है।',
          'केवल switch दबाना एक action है; light जलाना और prowler को सतर्क करना events नहीं बल्कि propositions हैं।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Davidson defends coarse-grained event particularism: a single primitive bodily action (moving one’s finger/flipping the switch) IS numerically identical with “turning on the light” and “alerting the prowler.” The differences among them lie in our descriptions (which trace further causal consequences) and in which descriptions are intentional, not in a multiplication of distinct concrete actions.',
        teachingTakeaway:
          'One event-particular, many descriptions: Davidson avoids multiplying events every time an action has an additional effect.',
        explanationHi:
          'Davidson coarse-grained event particularism का समर्थन करते हैं: उंगली से switch दबाने की एक ही शारीरिक घटना संख्यात्मक रूप से ’light जलाना’ और ’prowler को सतर्क करना’ के बराबर है। फर्क अलग-अलग घटनाओं का नहीं, बल्कि एक ही घटना के अलग-अलग descriptions का है।',
        distractorAnalysis: {
          0: {
            trapName: 'Landesman Universalist Confusion',
            whyTempting:
              'Landesman (1969) treats actions as universals.',
            refutation:
              'Davidson explicitly holds that events and actions are concrete, unrepeatable PARTICULARS, not universals.'
          },
          1: {
            trapName: 'Goldman / Kim Fine-Grained Trap',
            whyTempting:
              'Alvin Goldman’s level-generation and Jaegwon Kim’s property-exemplification treat each description as a distinct action/event.',
            refutation:
              'That is the exact rival view Davidson opposes; for Davidson, coarse-grained identity yields ONE event.'
          },
          3: {
            trapName: 'Chisholm Propositionalism Blend',
            whyTempting:
              'Chisholm treats events as propositions, and students may split the bodily act from its consequences.',
            refutation:
              'Davidson explicitly rejects Chisholm’s propositionalism and affirms that “alerting the prowler” is still the agent’s concrete action-event under an unintentional description.'
          }
        }
      },
      {
        id: 'dse60_mcq_12',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Primary-Text',
        topic: 'Actions as Universals (Landesman 1969)',
        sourceAnchor: 'Landesman (1969), Actions as Universals, APQ 6(3), pp. 247–252',
        stem: 'Which ontological distinction does Charles Landesman draw in “Actions as Universals” (1969) to explain how two different people—or the same person on two different days—can perform “the same action”?',
        stemHi: 'Charles Landesman “Actions as Universals” (1969) में यह समझाने के लिए कौन-सा ontological फर्क करते हैं कि दो अलग लोग—या एक ही व्यक्ति दो अलग दिनों में—“एक ही action” कैसे कर सकते हैं?',
        options: [
          'Actions are identical with completed four-dimensional spatio-temporal processes that lack repeatable features.',
          'Actions are propositions that exist outside time and never require physical performances.',
          'Actions are grammatical adverbs rather than real entities of any ontological kind.',
          'Actions are repeatable universals (act-types/properties) exemplified by agents, whereas dated individual doings at specific times are their concrete performances or instantiations.'
        ],
        optionsHi: [
          'Actions पूरी हो चुकी चार-आयामी spatio-temporal processes हैं जिनमें दोहराए जाने वाले गुण नहीं होते।',
          'Actions ऐसे propositions हैं जो समय से बाहर रहते हैं और उन्हें कभी शारीरिक performance की जरूरत नहीं होती।',
          'Actions किसी भी तरह की वास्तविक ontological entities नहीं, बल्कि सिर्फ व्याकरण के adverbs हैं।',
          'Actions दोहराए जाने योग्य universals (act-types/properties) हैं जिन्हें agents पूरा करते हैं, जबकि किसी खास वक्त पर किए गए अलग-अलग काम उनके ठोस performances या instantiations हैं।',
        ],
        correctIndex: 3,
        correctExplanation:
          'Landesman argues that “raising one’s hand” or “signing a check” is an action-universal (a repeatable kind of doing that multiple agents can perform or one agent can repeat), while an individual performance at time t is the concrete instantiation or exemplification of that universal.',
        teachingTakeaway:
          'Landesman separates the repeatable ACTION (universal) from the dated PERFORMANCE (instantiation).',
        explanationHi:
          'Landesman ’हाथ उठाने’ या ’चेक साइन करने’ जैसे काम को एक दोहराए जाने योग्य action-universal मानते हैं जिसे कई लोग या एक इंसान बार-बार कर सकता है। किसी खास समय t पर किया गया ठोस काम उस action का performance (instantiation) होता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Process-Particular Misattribution',
            whyTempting:
              'Helen Steward defends processes in Unit 3.',
            refutation:
              'Steward’s processes are concrete temporal unfoldings, the opposite of Landesman’s repeatable universals.'
          },
          1: {
            trapName: 'Chisholm Propositionalism Swap',
            whyTempting:
              'Both universals and propositions are abstracta.',
            refutation:
              'Chisholm (1970) treats events as propositions (which may or may not obtain), whereas Landesman treats actions as universals/properties exemplified in performances.'
          },
          2: {
            trapName: 'Pure Linguistic Deflationism',
            whyTempting:
              'Unit 4 analyzes adverbs and action-words.',
            refutation:
              'Landesman explicitly offers an ontological inquiry into the metaphysics of action, positing universals rather than dismissing actions as mere grammar.'
          }
        }
      },
      {
        id: 'dse60_mcq_13',
        unitNumber: 3,
        tier: 'Advanced',
        questionType: 'Multi-Statement',
        topic: 'Actions as Processes (Steward 2012)',
        sourceAnchor: 'Steward (2012), Actions as Processes, Philosophical Perspectives 26(1)',
        stem: 'Consider Helen Steward’s arguments in “Actions as Processes” (2012):\nI. The imperfective paradox shows that “Mary is walking to the store” can be true even if Mary is interrupted and “Mary walked to the store” never becomes true.\nII. Unlike static, bounded events, processes are dynamic unfoldings that occur over time and allow ongoing agential control and interruption.\nIII. Steward concludes that actions are abstract universals outside space and time.\nWhich statements are accurate?',
        stemHi: '“Actions as Processes” (2012) में Helen Steward के तर्कों पर विचार करें:\nI. Imperfective paradox दिखाता है कि “Mary दुकान तक पैदल जा रही है” सच हो सकता है, भले ही Mary बीच में रुक जाए और “Mary दुकान तक पैदल गई” कभी सच न हो।\nII. स्थिर, सीमित events के उलट, processes समय में खुलने वाली गतिशील प्रक्रियाएँ हैं जिनमें लगातार agential control और बीच में रुकावट संभव है।\nIII. Steward निष्कर्ष निकालती हैं कि actions समय और स्थान से बाहर abstract universals हैं।\nकौन-से कथन सही हैं?',
        options: [
          'I and II only',
          'II and III only',
          'I and III only',
          'I, II, and III'
        ],
        optionsHi: [
          'केवल I और II',
          'केवल II और III',
          'केवल I और III',
          'I, II और III सभी',
        ],
        correctIndex: 0,
        correctExplanation:
          'Steward (2012) uses the imperfective paradox (I) and the phenomenology/metaphysics of ongoing agential steering and interruption (II) to argue that actions are concrete temporal PROCESSES rather than completed events. Statement III describes Landesman’s universalism, which Steward rejects.',
        teachingTakeaway:
          'The imperfective paradox (“was V-ing” without “V-ed”) is Steward’s signature argument that actions are dynamic processes, not finished event-blocks.',
        explanationHi:
          'Steward (2012) imperfective paradox (I) और काम के दौरान चलते रहने वाले नियंत्रण व रुकावट (II) के आधार पर साबित करती हैं कि actions बंद हो चुके events नहीं बल्कि ठोस temporal processes हैं। कथन III गलत है क्योंकि वह Landesman का universalism है, Steward का view नहीं।',
        distractorAnalysis: {
          1: {
            trapName: 'Universal vs. Process Merger',
            whyTempting:
              'Processes can instantiate types, tempting students to lump Steward with Landesman.',
            refutation:
              'Steward’s processes unfold concretely in space and time under an agent’s real-time control; they are not timeless abstract universals (III).'
          },
          2: {
            trapName: 'Missing Agential Steering + Including III',
            whyTempting:
              'Students recall the imperfective paradox but misremember Steward’s positive ontology.',
            refutation:
              'Statement II is Steward’s core positive thesis, whereas III belongs to Landesman.'
          },
          3: {
            trapName: 'Category Collapse Trap',
            whyTempting:
              'All three items come from Unit 3 vocabulary.',
            refutation:
              'Unit 3 explicitly contrasts three rival ontologies: Particulars (Davidson), Universals (Landesman), and Processes (Steward).'
          }
        }
      },
      {
        id: 'dse60_mcq_14',
        unitNumber: 3,
        tier: 'Expert',
        questionType: 'Assertion-Reason',
        topic: 'Processes, Activities, and Actions (David Charles 2018)',
        sourceAnchor: 'Charles (2018), Processes, Activities, and Actions',
        stem: 'Assertion [A]: David Charles argues that a satisfactory ontology of action must distinguish Aristotelian processes (kinēseis) from activities (energeiai) rather than collapsing all actions into either bare events or a single undifferentiated class of processes. Reason [R]: Processes like building a house are incomplete until they reach an external endpoint (telos), whereas activities like thinking or seeing have an internal end and are complete at every moment of their occurrence.',
        stemHi: 'Assertion [A]: David Charles तर्क देते हैं कि action की सही ontology के लिए सभी actions को सिर्फ events या एक ही तरह की processes में मिलाने के बजाय अरस्तू के processes (kinēseis) और activities (energeiai) में फर्क करना जरूरी है। Reason [R]: घर बनाने जैसे processes किसी बाहरी मंजिल (telos) तक पहुँचने से पहले अधूरे रहते हैं, जबकि सोचने या देखने जैसी activities का उद्देश्य उन्हीं के भीतर होता है और वे अपने घटने के हर पल में पूरी होती हैं।',
        options: [
          '[A] is true, but [R] is false because Aristotle defines activities (energeiai) as incomplete motions that exist only after completion.',
          'Both [A] and [R] are true, and [R] provides the exact Aristotelian distinction supporting [A].',
          '[A] is false, because David Charles defends Davidson’s flat event-particular ontology without Aristotelian categories.',
          '[A] is false and [R] is true, since human actions never involve goal-directed processes.'
        ],
        optionsHi: [
          '[A] सही है, लेकिन [R] गलत है क्योंकि अरस्तू activities (energeiai) को ऐसी अधूरी गतियाँ मानते हैं जो पूरा होने के बाद ही मौजूद होती हैं।',
          '[A] और [R] दोनों सही हैं, और [R] [A] के समर्थन में सटीक Aristotelian फर्क देता है।',
          '[A] गलत है, क्योंकि David Charles बिना किसी Aristotelian श्रेणियों के Davidson की event-particular ontology का बचाव करते हैं।',
          '[A] गलत है और [R] सही है, क्योंकि मानवीय actions में कभी goal-directed processes शामिल नहीं होते।',
        ],
        correctIndex: 1,
        correctExplanation:
          'In “Processes, Activities, and Actions” (2018), David Charles draws on Aristotle’s distinction between kinēsis (goal-directed process incomplete while underway toward an external limit, e.g., walking to a destination) and energeia (activity whose end is internal and already complete at each instant, e.g., seeing or contemplating), refining contemporary process theories of action.',
        teachingTakeaway:
          'Kinēsis = telic, incomplete while underway; Energeia = atelic, complete at every instant; David Charles brings both to bear on human agency.',
        explanationHi:
          '“Processes, Activities, and Actions” (2018) में David Charles अरस्तू का प्रसिद्ध फर्क लाते हैं: kinēsis (लक्ष्य की ओर बढ़ती प्रक्रिया जो पूरा होने से पहले अधूरी है) और energeia (ऐसी गतिविधि जो हर क्षण में पूर्ण है)। दोनों कथन सही हैं और [R] सीधे [A] की बुनियाद समझाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Kinēsis/Energeia Inversion',
            whyTempting:
              'Both Greek terms appear together in Aristotle’s Metaphysics Theta and Nicomachean Ethics.',
            refutation:
              'It is kinēsis (process/motion) that is incomplete while underway, whereas energeia (activity) is complete at each moment of its exercise.'
          },
          2: {
            trapName: 'Davidsonian Assimilation Error',
            whyTempting:
              'Davidson’s essay is also in Unit 3.',
            refutation:
              'Charles (2018) specifically contributes to the post-Davidsonian process/activity turn in Stout’s volume, critiquing flat event-particularism.'
          },
          3: {
            trapName: 'Exclusion of Telic Agency',
            whyTempting:
              'Focusing only on mental activities like thinking might make goal-directed action seem secondary.',
            refutation:
              'Human actions paradigmatically include goal-directed processes (building, walking to the store) alongside active capacities, which is why Charles retains BOTH categories.'
          }
        }
      },
      {
        id: 'dse60_mcq_15',
        unitNumber: 3,
        tier: 'Intermediate',
        questionType: 'Formal-Logic',
        topic: 'Event Individuation: Davidson vs. Chisholm / Fine-Grained Views',
        sourceAnchor: 'Davidson (2001), Events as Particulars; Suggested: Chisholm (1970)',
        stem: 'Let e1 be “Jones’s flipping of the switch” and e2 be “Jones’s alerting of the prowler” in Davidson’s scenario. Which formal statement best captures Davidson’s coarse-grained identity thesis as opposed to fine-grained property-exemplification or propositional accounts?',
        stemHi: 'मान लीजिए Davidson के उदाहरण में e1 “Jones का switch दबाना” है और e2 “Jones का prowler को सतर्क करना” है। कौन-सा formal कथन fine-grained या propositional accounts के मुकाबले Davidson के coarse-grained identity thesis को सबसे सही दिखाता है?',
        options: [
          '(e1 ≠ e2) because Intentional(e1) ∧ ¬Intentional(e2), so Leibniz’s Law forbids identity.',
          '(e1 ∈ Propositions) ∧ (e2 ∈ Propositions) ∧ (Occurs(e1) ↔ Occurs(e2)).',
          '(e1 = e2) as concrete event-particulars, while “Intentional(...)” operates sensitively to descriptions d1, d2 rather than bare e.',
          '(∃x (Universal(x) ∧ Instantiates(Jones, x, e1) ∧ ¬Instantiates(Jones, x, e2))).'
        ],
        optionsHi: [
          '(e1 ≠ e2) क्योंकि Intentional(e1) ∧ ¬Intentional(e2), इसलिए Leibniz’s Law इनकी एकरूपता को रोकता है।',
          '(e1 ∈ Propositions) ∧ (e2 ∈ Propositions) ∧ (Occurs(e1) ↔ Occurs(e2))।',
          'ठोस event-particulars के रूप में (e1 = e2) है, जबकि “Intentional(...)” केवल bare e पर नहीं बल्कि descriptions d1, d2 के हिसाब से काम करता है।',
          '(∃x (Universal(x) ∧ Instantiates(Jones, x, e1) ∧ ¬Instantiates(Jones, x, e2)))।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Davidson maintains numerical identity (e1 = e2) at the extensional ontological level of concrete event-particulars, blocking Leibniz’s Law counterexamples by showing that “intentional” is a description-sensitive (intensional) predicate rather than a bare extensional property of the event itself.',
        teachingTakeaway:
          'Extensional event identity (e1 = e2) coexists with intensional failure of substitution under distinct descriptions d1 and d2.',
        explanationHi:
          'Davidson मानते हैं कि ontology के स्तर पर दोनों एक ही ठोस घटना हैं (e1 = e2)। Leibniz’s Law के objection से वे यह दिखाकर बचते हैं कि ’intentional’ कोई सीधा extensional गुण नहीं बल्कि description-sensitive (intensional) predicate है, इसलिए d1 और d2 पर इसका नतीजा अलग आ सकता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Goldman / Kim Leibniz’s Law Objection',
            whyTempting:
              'This is the exact formal objection raised by fine-grained theorists against Davidson.',
            refutation:
              'The stem asks for DAVIDSON’s coarse-grained thesis, not his opponents’ objection.'
          },
          1: {
            trapName: 'Chisholm’s Propositional Account',
            whyTempting:
              'Chisholm (1970) treats events as propositions that occur or recur.',
            refutation:
              'Davidson explicitly rejects Chisholm’s propositional view in “Events as Particulars.”'
          },
          3: {
            trapName: 'Landesman’s Universalist Formula',
            whyTempting:
              'Uses instantiation of universals, a genuine Unit 3 option.',
            refutation:
              'That reflects Landesman’s act-type metaphysics, not Davidson’s coarse-grained event-particular identity.'
          }
        }
      },
      {
        id: 'dse60_mcq_16',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Formal-Logic',
        topic: 'Logical Form of Action-Sentences (Davidson)',
        sourceAnchor: 'Davidson (2001), The Logical Form of Action Sentences',
        stem: 'Which logical-form representation does Davidson propose for “Jones buttered the toast slowly in the bathroom” so that “Jones buttered the toast” follows validly in standard first-order logic?',
        stemHi: 'Davidson “Jones buttered the toast slowly in the bathroom” के लिए कौन-सा logical-form सुझाते हैं ताकि standard first-order logic में “Jones buttered the toast” उससे validly निकल सके?',
        options: [
          'ButteredSlowlyInBathroom(Jones, toast)',
          'Buttered(Jones, toast, slowly, bathroom)',
          '∀e (Buttered(Jones, toast, e) → (Slowly(e) ∧ In(bathroom, e)))',
          '∃e (Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e))'
        ],
        optionsHi: [
          'ButteredSlowlyInBathroom(Jones, toast) — एक ही संयुक्त predicate के रूप में',
          'Buttered(Jones, toast, slowly, bathroom) — निश्चित argument स्थानों के साथ',
          '∀e (Buttered(Jones, toast, e) → (Slowly(e) ∧ In(bathroom, e))) — सार्वभौमिक quantifier के साथ',
          '∃e (Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e)) — event पर existential quantifier के साथ',
        ],
        correctIndex: 3,
        correctExplanation:
          'Davidson introduces an existential quantifier over events (∃e) and treats the verb plus each extensional adverbial modifier as conjoined predicates of that event e. Dropping “slowly” or “in the bathroom” is then valid simply by standard conjunction elimination (∧-elimination).',
        teachingTakeaway:
          'Existential event-quantification (∃e) turns adverb-dropping entailments into elementary conjunction elimination.',
        explanationHi:
          'Davidson एक existential quantifier (∃e) जोड़ते हैं और verb तथा हर extensional adverb को उसी event e के conjoined predicates बना देते हैं। इससे ’slowly’ या ’in the bathroom’ हटाकर ’Jones buttered the toast’ निकालना साधारण conjunction elimination (A ∧ B ⊢ A) से एकदम valid हो जाता है।',
        distractorAnalysis: {
          0: {
            trapName: 'Fused Predicate Dead-End',
            whyTempting:
              'Preserves simple 2-place verb structure by absorbing adverbs into the predicate name.',
            refutation:
              'In first-order logic, ButteredSlowlyInBathroom(j, t) is an atomic symbol from which Buttered(j, t) CANNOT be deduced.'
          },
          1: {
            trapName: 'Variable Polyadicity Trap',
            whyTempting:
              'Adding extra argument slots for manner and place looks natural.',
            refutation:
              'Because arbitrarily many adverbs can be added, the verb would lack fixed arity, and dropping arguments is invalid in standard predicate logic.'
          },
          2: {
            trapName: 'Universal Quantifier Reversal',
            whyTempting:
              'Uses the event variable e correctly but picks the wrong quantifier.',
            refutation:
              '∀e (... → ...) would assert vacuously that EVERY event of Jones buttering toast was slow and in the bathroom—far too strong and false if no such event occurred.'
          }
        }
      },
      {
        id: 'dse60_mcq_17',
        unitNumber: 4,
        tier: 'Intermediate',
        questionType: 'Conceptual',
        topic: 'The Variable Polyadicity Problem',
        sourceAnchor: 'Davidson (2001), The Logical Form of Action Sentences',
        stem: 'What philosophical and logical problem does “variable polyadicity” pose for naive predicate-logic analyses of action-sentences, and what ontological conclusion does Davidson draw from solving it?',
        stemHi: '“Variable polyadicity” action-sentences के सीधे-सादे predicate-logic विश्लेषण के सामने क्या तार्किक समस्या खड़ी करती है, और इसे सुलझाकर Davidson कौन-सा ontological निष्कर्ष निकालते हैं?',
        options: [
          'Action-verbs can take an indefinite number of adverbial modifiers, breaking fixed-arity predicates; solving this via ∃e semantically commits us to events as real particulars in our ontology.',
          'Action-verbs can never appear in the past tense unless we adopt tense-free propositional logic.',
          'Every adverb must be treated as a logical constant identical to negation, proving events do not exist.',
          'Action-sentences are strictly meaningless unless translated into Wittgensteinian ostensive definitions.'
        ],
        optionsHi: [
          'Action-verbs के साथ अनगिनत adverbial modifiers जुड़ सकते हैं जिससे fixed-arity predicates टूट जाते हैं; इसे ∃e से सुलझाने पर हम भाषाई तौर पर अपनी ontology में वास्तविक particulars के रूप में events को मानने के लिए प्रतिबद्ध हो जाते हैं।',
          'जब तक हम tense-free propositional logic न अपनाएँ, action-verbs कभी past tense में नहीं आ सकते।',
          'हर adverb को negation जैसा logical constant मानना पड़ता है, जिससे साबित होता है कि events मौजूद नहीं हैं।',
          'Action-sentences तब तक पूरी तरह अर्थहीन रहते हैं जब तक उन्हें Wittgenstein की ostensive definitions में न बदला जाए।',
        ],
        correctIndex: 0,
        correctExplanation:
          'Since we can endlessly append adverbs of time, place, instrument, and manner (“with a knife, at midnight, in the kitchen, quietly...”), fixed-arity predicates fail (variable polyadicity). Davidson’s solution quantifies over events (∃e), which—following Quine’s criterion of ontological commitment—demonstrates that semantic analysis of action-sentences directly supports an ontology of concrete events.',
        teachingTakeaway:
          'Unit 4’s semantic puzzle (variable polyadicity) provides the decisive linguistic argument for Unit 3’s ontology (events as particulars).',
        explanationHi:
          'चूँकि किसी भी क्रिया के साथ समय, जगह, औज़ार और तरीके के अनगिनत adverbs जोड़े जा सकते हैं, इसलिए निश्चित argument वाले predicates नाकाम हो जाते हैं (variable polyadicity)। ∃e के जरिए इसे हल करते ही Quine के नियम से हमारी ontology में concrete event-particulars का वजूद साबित हो जाता है।',
        distractorAnalysis: {
          1: {
            trapName: 'Tense-Logic Distractor',
            whyTempting:
              'Action sentences often use past tense (“buttered”).',
            refutation:
              'Variable polyadicity concerns the indefinite number of adverbial modifiers, not grammatical tense alone.'
          },
          2: {
            trapName: 'Anti-Ontological Inversion',
            whyTempting:
              'Some nominalists try to paraphrase events away.',
            refutation:
              'Davidson’s solution commits us TO the existence of events as values of bound variables e, rather than eliminating them.'
          },
          3: {
            trapName: 'Wittgensteinian Mischmasch',
            whyTempting:
              'Blends Unit 2 terminology into Unit 4 semantics.',
            refutation:
              'Wittgenstein himself critiques ostensive definition as foundational in PI; Davidson uses Tarskian/Quinean formal semantics.'
          }
        }
      },
      {
        id: 'dse60_mcq_18',
        unitNumber: 4,
        tier: 'Advanced',
        questionType: 'Primary-Text',
        topic: 'Extension and Intension of Action-Words',
        sourceAnchor: 'Davidson (2001), Logical Form of Action Sentences; DSE 60 Unit 4 & Learning Outcome 4',
        stem: 'Why does the adverb “intentionally” (unlike “in the hallway” or “at midnight”) create a problem for treating every adverb as a purely extensional predicate of a bare event e?',
        stemHi: '“In the hallway” या “at midnight” के उलट, “intentionally” जैसा adverb हर adverb को bare event e का सीधा extensional predicate मानने में दिक्कत क्यों पैदा करता है?',
        options: [
          'Because “intentionally” is always synonymous with “slowly” and merely measures physical speed.',
          'Because “intentionally” is referentially opaque (intensional): substituting a co-referential description of the very same event (“alerted the prowler” for “flipped the switch”) can turn a true sentence into a false one.',
          'Because “intentionally” applies only to inanimate natural processes, never to human agents.',
          'Because Davidson proved that no human action is ever intentional under any description.'
        ],
        optionsHi: [
          'क्योंकि “intentionally” हमेशा “slowly” का पर्यायवाची होता है और सिर्फ शारीरिक रफ्तार नापता है।',
          'क्योंकि “intentionally” referentially opaque (intensional) है: एक ही event का दूसरा सही description (“switch दबाया” की जगह “prowler को सतर्क किया”) रखने से सच वाक्य झूठ हो सकता है।',
          'क्योंकि “intentionally” केवल निर्जीव प्राकृतिक प्रक्रियाओं पर लागू होता है, मानवीय agents पर कभी नहीं।',
          'क्योंकि Davidson ने साबित कर दिया कि कोई भी मानवीय action किसी भी description के तहत intentional नहीं होता।',
        ],
        correctIndex: 1,
        correctExplanation:
          'Extensional adverbs preserve truth under substitution of co-referential descriptions of the same event e. By contrast, “intentionally” is intensional (referentially opaque): “Jones flipped the switch intentionally” is true while “Jones alerted the prowler intentionally” is false, even though flipping the switch = alerting the prowler. Thus intentionality evaluates the event relative to its description/intension, not merely its bare extension.',
        teachingTakeaway:
          'Extensional modifiers attach transparently to e; intensional modifiers (“intentionally,” “deliberately”) depend on the description under which the agent acted.',
        explanationHi:
          'Extensional adverbs (जैसे जगह या समय) में एक ही घटना का दूसरा नाम रखने से वाक्य की सच्चाई नहीं बदलती। लेकिन ’intentionally’ referentially opaque है: ’Jones ने जानबूझकर switch दबाया’ सच है, जबकि उसी घटना के लिए ’Jones ने जानबूझकर prowler को सतर्क किया’ झूठ है।',
        distractorAnalysis: {
          0: {
            trapName: 'Manner-Adverb Assimilation',
            whyTempting:
              'Both “slowly” and “intentionally” are grammatical -ly adverbs.',
            refutation:
              'Grammatical surface similarity conceals a deep semantic gulf between extensional manner adverbs and intensional attitude-linked adverbs.'
          },
          2: {
            trapName: 'Absurd Scope Restriction',
            whyTempting:
              'None—clearly inverted.',
            refutation:
              '“Intentionally” applies paradigmatically to rational agents, not inanimate processes.'
          },
          3: {
            trapName: 'Skeptical Eliminativism Trap',
            whyTempting:
              'Opaque contexts sometimes tempt eliminativists.',
            refutation:
              'Davidson fully affirms intentional actions; his point is simply that they are intentional “under a description,” not bare extensional properties of events.'
          }
        }
      },
      {
        id: 'dse60_mcq_19',
        unitNumber: 4,
        tier: 'Basic',
        questionType: 'Conceptual',
        topic: 'Austin on Justifications vs. Excuses & Mistake vs. Accident',
        sourceAnchor: 'Austin (1970), A Plea for Excuses, Philosophical Papers, pp. 175–204',
        stem: 'In J. L. Austin’s “A Plea for Excuses” (1970), how does a JUSTIFICATION differ from an EXCUSE, and how does shooting a neighbor’s donkey “by mistake” differ from shooting it “by accident”?',
        stemHi: 'J. L. Austin के “A Plea for Excuses” (1970) में JUSTIFICATION और EXCUSE में क्या फर्क है, और पड़ोसी के गधे को “by mistake” गोली मारना “by accident” गोली मारने से कैसे अलग है?',
        options: [
          'A justification denies the act occurred; an excuse claims the act was morally admirable; “mistake” and “accident” are exact synonyms.',
          'A justification admits the act was wrong; an excuse claims the act was heroic; “by accident” means deliberate misidentification.',
          'In a justification, one accepts responsibility while defending the act as right/permissible; in an excuse, one admits the act was bad while reducing responsibility—and “by mistake” involves misidentifying the target, whereas “by accident” involves a mishap in execution.',
          'Justifications apply only to animals, whereas excuses apply only to speech-acts.'
        ],
        optionsHi: [
          'Justification काम होने से इनकार करता है; excuse काम को नैतिक रूप से बढ़िया बताता है; “mistake” और “accident” बिल्कुल एक ही हैं।',
          'Justification मानता है कि काम गलत था; excuse उसे बहादुरी बताता है; “by accident” का मतलब जानबूझकर गलत पहचान है।',
          'Justification में व्यक्ति जिम्मेदारी स्वीकार करते हुए काम को सही/उचित बताता है; excuse में वह मानता है कि काम गलत था पर जिम्मेदारी कम बताता है—और “by mistake” में लक्ष्य की गलत पहचान होती है, जबकि “by accident” में काम करने के दौरान चूक/हादसा होता है।',
          'Justifications सिर्फ जानवरों पर लागू होते हैं, जबकि excuses सिर्फ speech-acts पर।',
        ],
        correctIndex: 2,
        correctExplanation:
          'Austin sharply distinguishes justifications (accepting responsibility, arguing the act was good or warranted, e.g., self-defense) from excuses (admitting the act was undesirable/wrong, while pleading lack of full culpability). In his famous donkey illustration, shooting your neighbor’s donkey thinking it is yours is “by mistake” (cognitive error), while aiming at yours and hitting his because the gun slipped or the animal stepped in front is “by accident” (execution mishap).',
        teachingTakeaway:
          'Justification = “I did it, and it was right”; Excuse = “It was wrong, yet I did not simply do it freely/wittingly.” Mistake = wrong aim/identification; Accident = mishap in execution.',
        explanationHi:
          'Austin साफ फर्क करते हैं: justification कहता है ’मैंने यह किया और यह सही था’ (जैसे आत्मरक्षा), जबकि excuse कहता है ’यह गलत था, पर मेरी पूरी मर्जी या गलती नहीं थी’। गधे वाले मशहूर उदाहरण में mistake का मतलब पड़ोसी के गधे को अपना गधा समझ लेना (गलत पहचान) है, जबकि accident का मतलब निशाना लगाते वक्त गधे का हिल जाना या ट्रिगर फिसलना (execution की गड़बड़) है।',
        distractorAnalysis: {
          0: {
            trapName: 'Alibi / Synonym Collapse',
            whyTempting:
              'In casual speech people lump excuses, alibis, and justifications together.',
            refutation:
              'Austin’s entire paper is dedicated to separating justifications from excuses and showing that “mistake” and “accident” track distinct breakdowns.'
          },
          1: {
            trapName: 'Total Reversal of Terms',
            whyTempting:
              'Both terms appear in courtroom defenses.',
            refutation:
              'This reverses Austin’s definitions: an excuse concedes the badness of the act while mitigating blame, whereas a justification defends the act itself.'
          },
          3: {
            trapName: 'Austin Cross-Paper Confusion',
            whyTempting:
              'Students know Austin wrote How to Do Things with Words (speech-acts).',
            refutation:
              '“A Plea for Excuses” analyzes human actions and responsibility broadly, not just speech-acts.'
          }
        }
      },
      {
        id: 'dse60_mcq_20',
        unitNumber: 4,
        tier: 'Expert',
        questionType: 'Multi-Statement',
        topic: 'Austin’s “No Modification Without Aberration” & Trouser-Words',
        sourceAnchor: 'Austin (1970), A Plea for Excuses, pp. 189–193',
        stem: 'Consider J. L. Austin’s ordinary-language insights regarding action-modifiers:\nI. “No modification without aberration” states that adverbs like “voluntarily” or “intentionally” are naturally used only when there is something unusual, suspect, or aberrant in the situation.\nII. Words like “voluntarily” behave like “trouser-words,” where the negative/abnormal contrast (not by mistake, not under duress, not accidentally) wears the trousers and sets the modifier’s sense.\nIII. Austin therefore argues that Davidson’s ∃e formalization proves every normal action contains an explicit inner mental episode named “voluntariness.”\nWhich statements accurately reflect Austin’s view?',
        stemHi: 'Action-modifiers के बारे में J. L. Austin के ordinary-language विचारों पर ध्यान दें:\nI. “No modification without aberration” बताता है कि “voluntarily” या “intentionally” जैसे adverbs स्वाभाविक रूप से तभी बोले जाते हैं जब स्थिति में कुछ असामान्य, संदिग्ध या गड़बड़ हो।\nII. “Voluntarily” जैसे शब्द “trouser-words” की तरह काम करते हैं, जहाँ नकारात्मक/असामान्य पहलू (गलती से नहीं, दबाव में नहीं, हादसे से नहीं) मुख्य भूमिका निभाकर शब्द को अर्थ देता है।\nIII. इसलिए Austin तर्क देते हैं कि Davidson का ∃e विश्लेषण साबित करता है कि हर सामान्य action के अंदर “voluntariness” नाम की एक स्पष्ट मानसिक घटना होती है।\nकौन-से कथन Austin के विचार को सही दिखाते हैं?',
        options: [
          'I only',
          'II and III only',
          'I and III only',
          'I and II only'
        ],
        optionsHi: [
          'केवल I',
          'केवल II और III',
          'केवल I और III',
          'केवल I और II',
        ],
        correctIndex: 3,
        correctExplanation:
          'Statements I and II capture Austin’s central ordinary-language critique: action-modifiers are triggered by aberrations (“no modification without aberration”) and function as trouser-words ruling out diverse failures rather than naming a positive inner mental act. Statement III is doubly false—Austin opposed inner mental episodes of voluntariness and wrote independently of Davidson’s ∃e formalism.',
        teachingTakeaway:
          'Austin undermines the myth of positive inner “acts of will/volition” from the side of ordinary language: “voluntarily” rules out specific aberrations.',
        explanationHi:
          'कथन I और II Austin की आम भाषा वाली आलोचना को सटीक रखते हैं: ’voluntarily’ जैसे शब्द किसी गड़बड़ या शक के वक्त ही आते हैं और trouser-words बनकर खास तरह की नाकामियों को खारिज करते हैं। कथन III बिल्कुल उल्टा है क्योंकि Austin किसी अंदरूनी ’voluntariness’ के मिथक को तोड़ते हैं।',
        distractorAnalysis: {
          0: {
            trapName: 'Incomplete Recognition of Trouser-Word Logic',
            whyTempting:
              '“No modification without aberration” is Austin’s most quoted slogan.',
            refutation:
              'The trouser-word principle (II) is Austin’s direct semantic explanation of WHY I holds.'
          },
          1: {
            trapName: 'Anachronistic Davidson–Austin Conflation',
            whyTempting:
              'Both Davidson and Austin belong to Unit 4.',
            refutation:
              'Austin rejects the idea that “voluntarily” names an inner mental episode (and Davidson never posits an inner episode named “voluntariness” either).'
          },
          2: {
            trapName: 'Inclusion of Anti-Austinian III',
            whyTempting:
              'Recognizes I but misreads III.',
            refutation:
              'Austin opposes treating “voluntarily” as naming a uniform positive mental state.'
          }
        }
      }
    ],
    matchingColumns: [
      {
        id: 'dse60_match_u1',
        unitNumber: 1,
        tier: 'Intermediate',
        title: 'Unit 1: Causalists, Basic Actions & Non-Causal Challengers',
        instruction: 'Match each philosopher or technical thesis in Column A with its exact counterpart in Column B.',
        instructionHi:
          'Column A के हर दार्शनिक या तकनीकी विचार को Column B के उसके सटीक हिस्से से मिलाएँ।',
        columnAHeader: 'Thinker / Concept (Unit 1)',
        columnBHeader: 'Core Thesis / Distinction',
        pairs: [
          {
            id: 'dse60_m1_p1',
            left: 'Donald Davidson — Primary Reason (C1 + C2)',
            right: 'Pro-attitude + belief that rationalizes an action under a description AND causes it',
            rationale:
              'Davidson’s “Actions, Reasons, and Causes” combines rationalizing fit (C1) with causal efficacy (C2).',
            rationaleHi:
              'Davidson के ’Actions, Reasons, and Causes’ में Primary Reason का मतलब यही है कि pro-attitude और belief मिलकर action को rationalize (C1) भी करते हैं और उसका cause (C2) भी बनते हैं।',
          },
          {
            id: 'dse60_m1_p2',
            left: 'Arthur Danto — Basic Action',
            right: 'An unmediated action performed directly, not by performing any other prior action',
            rationale:
              'Danto (1963) proves via regress that mediated “doing B by doing A” presupposes basic actions.',
            rationaleHi:
              'Arthur Danto (1963) regress argument से दिखाते हैं कि ’A के जरिए B करने’ की कड़ी को रोकने के लिए सीधे किए जाने वाले Basic Actions जरूरी हैं।',
          },
          {
            id: 'dse60_m1_p3',
            left: 'Davidson’s Reply to Logical Connection Argument',
            right: 'Causation relates concrete events extensionally; logical links hold only between descriptions',
            rationale:
              'Separating ontology (events) from semantics (descriptions) neutralizes Melden’s Humean objection.',
            rationaleHi:
              'Logical Connection Argument के जवाब में Davidson events (extensional causation) और descriptions (logical रिश्ते) को अलग करके Melden के objection को खत्म करते हैं।',
          },
          {
            id: 'dse60_m1_p4',
            left: 'Julia Tanney (1995)',
            right: 'Challenges the causal reading of “because” and presses deviant causal chain problems',
            rationale:
              'Tanney argues rational explanation renders action intelligible contextually rather than proving efficient causation.',
            rationaleHi:
              'Julia Tanney (1995) rational explanation के ’because’ को mechanical cause मानने से इनकार करती हैं और deviant causal chains की दिक्कत उठाती हैं।',
          },
          {
            id: 'dse60_m1_p5',
            left: 'H.-J. Glock (2014)',
            right: 'Defends normative/fact-based reasons for action against psychologistic mental-state causalism',
            rationale:
              'Glock distinguishes normative reasons speaking in favor of an act from empirical causes.',
            rationaleHi:
              'H.-J. Glock (2014) अंदरूनी मानसिक घटनाओं वाले causalism के उलट reasons को काम के पक्ष में खड़े normative तथ्य मानते हैं।',
          }
        ]
      },
      {
        id: 'dse60_match_u2',
        unitNumber: 2,
        tier: 'Intermediate',
        title: 'Unit 2: Wittgenstein’s Non-Causal Grammar of Action',
        instruction: 'Match each Wittgensteinian text or topic in Column A with its central philosophical move in Column B.',
        instructionHi:
          'Column A के हर Wittgensteinian पाठ या विषय को Column B की उसकी मुख्य दार्शनिक चाल से मिलाएँ।',
        columnAHeader: 'Text / Topic (Unit 2)',
        columnBHeader: 'Non-Causal / Grammatical Move',
        pairs: [
          {
            id: 'dse60_m2_p1',
            left: 'PI §§611–628 (Will & §621 Subtraction Question)',
            right: 'Rejects inner “acts of will” or kinaesthetic triggers; “willing must be the action itself”',
            rationale:
              'Voluntary action is not involuntary movement + ghostly mental push, but action in appropriate surroundings.',
            rationaleHi:
              'PI §§611–628 और §621 के subtraction सवाल में Wittgenstein किसी अंदरूनी ’act of will’ को नकारकर कहते हैं कि willing खुद action ही है।',
          },
          {
            id: 'dse60_m2_p2',
            left: 'PI §§629–660 (Intending)',
            right: 'Grounds intention in customs, institutions, and natural expressions rather than inner pictures',
            rationale:
              'Intending to play chess presupposes the public technique/institution of chess, not a private mental snapshot.',
            rationaleHi:
              'PI §§629–660 में Wittgenstein दिखाते हैं कि chess खेलने जैसा इरादा किसी निजी मानसिक तस्वीर से नहीं बल्कि सार्वजनिक रिवाजों और संस्थाओं से जुड़ा होता है।',
          },
          {
            id: 'dse60_m2_p3',
            left: 'PI §§571–594 & Part II (Beliefs & Moore’s Paradox)',
            right: 'Exposes first-person assertoric commitment vs. third-person descriptive ascription',
            rationale:
              '“I believe p” is not an observational report of a continuous internal mental state.',
            rationaleHi:
              'PI §§571–594 और Part II में Moore’s Paradox से साफ होता है कि ’I believe p’ किसी अंदरूनी हालत की रिपोर्ट नहीं, बल्कि first-person commitment है।',
          },
          {
            id: 'dse60_m2_p4',
            left: 'Cause and Effect: An Intuitive Awareness (1976)',
            right: 'Traces causation to primitive non-inductive reactions while separating it from giving reasons',
            rationale:
              'Causal tracking rests on primitive behavioral reactions/hypotheses, unlike non-inductive first-person reasons.',
            rationaleHi:
              'Cause and Effect (1976) में वे causation को आदिम बिना अनुमान वाले रिएक्शन से जोड़ते हैं और इसे reason देने से अलग रखते हैं।',
          },
          {
            id: 'dse60_m2_p5',
            left: 'On the Freedom of Will (1993) & Scott (1996) / Verheggen (2017)',
            right: 'Dissolves determinism vs. indeterminism by distinguishing natural regularity from compulsion',
            rationale:
              'Predictability/laws do not coerce agents, and uncaused randomness would not constitute free action.',
            rationaleHi:
              'On the Freedom of Will (1993) और Scott/Verheggen दिखाते हैं कि प्राकृतिक नियम जबरदस्ती (compulsion) नहीं करते, जिससे determinism बनाम indeterminism का भ्रम टूटता है।',
          }
        ]
      },
      {
        id: 'dse60_match_u3',
        unitNumber: 3,
        tier: 'Advanced',
        title: 'Unit 3: Rival Ontologies of Action',
        instruction: 'Match each ontologist in Column A with the ontological category and hallmark argument in Column B.',
        instructionHi:
          'Column A के हर ontologist को Column B की उसकी ontological श्रेणी और मुख्य तर्क से मिलाएँ।',
        columnAHeader: 'Philosopher (Unit 3)',
        columnBHeader: 'Ontological Category & Hallmark Feature',
        pairs: [
          {
            id: 'dse60_m3_p1',
            left: 'Donald Davidson (Events as Particulars)',
            right: 'Concrete, unrepeatable dated event-particulars individuated coarse-grainedly across descriptions',
            rationale:
              'One physical movement can be described as flipping a switch, turning on a light, and alerting a prowler.',
            rationaleHi:
              'Davidson actions को ठोस, न दोहराए जाने वाले dated event-particulars मानते हैं जहाँ एक ही शारीरिक हरकत कई descriptions के नीचे आती है।',
          },
          {
            id: 'dse60_m3_p2',
            left: 'Charles Landesman (1969)',
            right: 'Repeatable action-universals (act-types) instantiated by concrete dated performances',
            rationale:
              'Explains how two people or one person at two times can perform literally “the same action.”',
            rationaleHi:
              'Charles Landesman (1969) actions को दोहराए जाने योग्य universals (act-types) मानते हैं ताकि दो लोग सचमुच ’एक ही action’ कर सकें।',
          },
          {
            id: 'dse60_m3_p3',
            left: 'Helen Steward (2012)',
            right: 'Dynamic unfolding processes motivated by the imperfective paradox and agential steering',
            rationale:
              'An interrupted action (“was building a house”) shows processes exist in progress without completed event-boundaries.',
            rationaleHi:
              'Helen Steward (2012) imperfective paradox और चलते काम पर नियंत्रण के आधार पर actions को dynamic unfolding processes मानती हैं।',
          },
          {
            id: 'dse60_m3_p4',
            left: 'David Charles (2018)',
            right: 'Aristotelian division of telic processes (kinēseis) vs. complete-at-each-instant activities (energeiai)',
            rationale:
              'Distinguishes goal-directed processes incomplete before their limit from active capacities exercised completely at every moment.',
            rationaleHi:
              'David Charles (2018) अरस्तू के सहारे अधूरे रहने वाले लक्ष्य-केंद्रित processes (kinēseis) और हर पल पूरे होने वाले activities (energeiai) में फर्क करते हैं।',
          },
          {
            id: 'dse60_m3_p5',
            left: 'Roderick Chisholm (1970, contrasted by Davidson)',
            right: 'Events conceived as repeatable abstract propositions or states of affairs',
            rationale:
              'Davidson’s “Events as Particulars” explicitly targets and rejects Chisholm’s propositional event-ontology.',
            rationaleHi:
              'Roderick Chisholm (1970) events को दोहराए जाने वाले abstract propositions या states of affairs मानते हैं, जिसे Davidson खारिज करते हैं।',
          }
        ]
      },
      {
        id: 'dse60_match_u4',
        unitNumber: 4,
        tier: 'Intermediate',
        title: 'Unit 4: Semantics of Verbs, Adverbs & Excuses',
        instruction: 'Match each semantic or ordinary-language concept in Column A with its exact analytical role in Column B.',
        instructionHi:
          'Column A के हर semantic या ordinary-language विचार को Column B की उसकी सटीक विश्लेषणात्मक भूमिका से मिलाएँ।',
        columnAHeader: 'Concept / Distinction (Unit 4)',
        columnBHeader: 'Analytical Role in Action-Language',
        pairs: [
          {
            id: 'dse60_m4_p1',
            left: 'Existential Event Quantification (∃e)',
            right: 'Turns adverb-dropping inferences into standard first-order conjunction elimination',
            rationale:
              'Davidson formalizes “buttered slowly in the bathroom” as ∃e (Buttered(..., e) ∧ Slowly(e) ∧ In(bathroom, e)).',
            rationaleHi:
              'Existential Event Quantification (∃e) हर extensional adverb को event e का conjunct बनाकर adverb-dropping को सीधे conjunction elimination से valid कर देता है।',
          },
          {
            id: 'dse60_m4_p2',
            left: 'Variable Polyadicity',
            right: 'The failure of fixed-arity verb predicates when indefinitely many adverbs are appended',
            rationale:
              'Because there is no fixed ceiling on modifiers, adding argument slots to verbs breaks predicate logic.',
            rationaleHi:
              'Variable Polyadicity बताती है कि अनगिनत adverbs जुड़ने की वजह से निश्चित स्थानों वाले verb predicates नाकाम हो जाते हैं।',
          },
          {
            id: 'dse60_m4_p3',
            left: 'Referential Opacity of “Intentionally”',
            right: 'Failure of truth-preserving substitution across co-referential descriptions of the same event',
            rationale:
              '“Flipped the switch intentionally” is true while “alerted the prowler intentionally” is false—revealing intensionality.',
            rationaleHi:
              '’Intentionally’ की referential opacity दिखाती है कि एक ही event का दूसरा सही नाम रख देने से truth-value बदल सकता है।',
          },
          {
            id: 'dse60_m4_p4',
            left: 'Austin’s Justification vs. Excuse',
            right: 'Defending an act as warranted vs. conceding it was wrong while mitigating blame',
            rationale:
              'Self-defense justifies; mistake, accident, or duress excuses.',
            rationaleHi:
              'Austin का Justification बनाम Excuse फर्क काम को सही ठहराने (जैसे आत्मरक्षा) और गलत मानकर blame कम करने (जैसे mistake/accident) को अलग करता है।',
          },
          {
            id: 'dse60_m4_p5',
            left: 'Austin’s “No Modification Without Aberration”',
            right: 'Adverbs like “voluntarily” function as trouser-words triggered only by abnormal possibilities',
            rationale:
              'The negative failures excluded (not forced, not accidental) give positive modifiers their working sense.',
            rationaleHi:
              'Austin का ’No Modification Without Aberration’ बताता है कि ’voluntarily’ जैसे trouser-words तभी काम आते हैं जब कोई असामान्य खराबी या शक मौजूद हो।',
          }
        ]
      }
    ],
    writtenQAs: [
      {
        id: 'dse60_qa_1',
        unitNumber: 1,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Distinguish between having a primary reason and acting because of that reason in Davidson’s “Actions, Reasons, and Causes.” Why does Davidson introduce Condition C2?',
        questionHi:
          'Davidson के “Actions, Reasons, and Causes” में किसी primary reason के होने और उस reason के कारण काम करने (acting because of that reason) के बीच अंतर स्पष्ट करें। Davidson Condition C2 क्यों लाते हैं?',
        keyTermsToInclude: [
          'Primary reason',
          'Pro-attitude and belief (Condition C1)',
          'Causal requirement (Condition C2)',
          'Because argument',
          'Rationalization'
        ],
        answerOutline: [
          'Define primary reason via Condition C1 (pro-attitude + belief).',
          'Explain why C1 alone cannot distinguish possessing a reason from acting on it.',
          'Show how Condition C2 (“a primary reason for an action is its cause”) supplies the force of “because.”',
          'Note Davidson’s key textual insight: rationalization is a species of causal explanation.'
        ],
        modelAnswer:
          'In “Actions, Reasons, and Causes” (2001, pp. 3–19), Donald Davidson argues that an action is intentional under some description only if it is rationalized by a primary reason. Under **Condition C1**, a primary reason R consists of (a) a **pro-attitude** (desire, want, moral conviction, or urge) toward actions of a certain kind, and (b) a **belief** that the action, under that description, belongs to that kind. However, C1 alone only establishes a logical or evaluative fit between R and the action A. A person can possess a perfectly good primary reason R to perform A, actually perform A, and yet *not* perform A *because* of R—for example, she might have two independent reasons for visiting a friend (to return a book and to hear gossip) and act solely out of the second while the first remains causally inert, or perform the movement accidentally. Purely non-causal accounts, which treat rationalization merely as redescribing an action in light of norms or rules, cannot explain this crucial difference between merely *having* a reason and *acting on* it. Therefore, Davidson introduces **Condition C2**: a primary reason for an action is its **cause**. Only by treating rationalization as a species of causal explanation can we account for the explanatory force of the word **“because”** in human action.',
        simpleAnswerHi:
          'Davidson के हिसाब से Condition C1 बताती है कि primary reason दो चीजों से बनता है: एक pro-attitude (जैसे इच्छा या लगाव) और यह belief कि किया जा रहा action उस तरह का है। लेकिन असल बात यह है कि सिर्फ C1 काफी नहीं है, क्योंकि इंसान के पास दो अच्छे reasons हो सकते हैं—या एक ऐसा reason हो सकता है जो मन में बस पड़ा रहे—और वह काम किसी और वजह से कर दे। इसलिए ’reason होना + action करना’ और ’उस reason की वजह से action करना’ में बड़ा फर्क है। इस ’because’ का असली मतलब पकड़ने के लिए Davidson Condition C2 जोड़ते हैं: primary reason को उस action का cause भी होना चाहिए, जिससे rationalization causal explanation का ही एक रूप बन जाता है।',
        examinerNote:
          'Award full marks when the candidate clearly pairs C1 (pro-attitude + belief) with the two-reasons / inert-reason illustration to motivate C2 (causation as the meaning of explanatory “because”).',
        sourceAnchor: 'Davidson (2001), Actions, Reasons, and Causes, pp. 3–12'
      },
      {
        id: 'dse60_qa_2',
        unitNumber: 1,
        tier: 'Expert',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question:
          'Critically evaluate Donald Davidson’s Causal Theory of Action. How does he defend causalism against the Logical Connection Argument, how do Danto’s basic actions fit into the structural picture, and how effectively do Julia Tanney (1995) and H.-J. Glock (2014) challenge causalism?',
        questionHi:
          'Donald Davidson की Causal Theory of Action का आलोचनात्मक मूल्यांकन करें। वे Logical Connection Argument से causalism को कैसे बचाते हैं, Danto के basic actions इसमें कैसे फिट होते हैं, और Julia Tanney (1995) व H.-J. Glock (2014) की चुनौतियाँ कितनी असरदार हैं?',
        keyTermsToInclude: [
          'Condition C1 and C2',
          'Logical Connection Argument',
          'Extensional events vs. intensional descriptions',
          'Anomalous monism / strict physical laws',
          'Basic actions (Danto)',
          'Deviant causal chains',
          'Normative reasons (Glock / Tanney)'
        ],
        answerOutline: [
          'Introduction: The mid-century anti-causal consensus vs. Davidson’s causalist turn.',
          'Exposition of Davidson’s C1 + C2 and the “because” argument.',
          'Davidson’s rebuttal of the Logical Connection Argument and the covering-law objection.',
          'Structural anchor: Danto’s regress argument for basic actions and its compatibility/tension with Davidson.',
          'Anti-causalist counteroffensive: Tanney’s critique of the causal “because,” deviant causal chains, and Glock’s normative/fact-based account of reasons.',
          'Critical synthesis: Where causalism survives as a necessary constraint vs. where normativity resists purely mechanical reduction.'
        ],
        modelAnswer:
          '### 1. Introduction: The Causal vs. Non-Causal Divide\nPrior to Donald Davidson’s landmark essay “Actions, Reasons, and Causes” (originally 1963; in *Essays on Actions and Events*, 2001, pp. 3–19), neo-Wittgensteinian philosophers largely agreed that explaining an action by citing a reason is fundamentally different from explaining an event by citing a cause. On that orthodoxy, reasons justify, redescribe, or situate conduct within rules and motives, whereas causes are empirical mechanisms linking logically independent events. Davidson inverted this consensus by arguing that **rationalization is a species of causal explanation**.\n\n### 2. Davidson’s Primary-Reason Model and the “Because” Argument\nDavidson builds his theory around two conditions. **Condition C1** states that R is a primary reason why an agent performed action A under description d only if R combines a **pro-attitude** toward actions with property F and a **belief** that A under d has F. One concrete movement (flipping a switch) can fall under several descriptions (turning on the light, illuminating the room, alerting a prowler), being intentional only under the descriptions rationalized by the agent’s belief-desire pair. Yet C1 cannot stand alone. An agent may possess a primary reason R that rationalizes A and still do A for a totally different reason R*, or inadvertently. Non-causalists who stop at rational coherence cannot distinguish merely *having* a reason from *acting because of* it. Hence **Condition C2**: a primary reason for an action must be its **cause**.\n\n### 3. Defending Causalism: The Logical Connection Argument and Covering Laws\nDavidson systematically dismantles the two main anti-causalist objections:\n- **The Logical Connection Argument:** Following Hume, critics (such as Melden) argued that causes and effects must be “separate existences,” whereas a desire (“wanting to flip the switch”) is conceptually tied to its action (“flipping the switch”). Davidson’s decisive reply distinguishes **ontology** from **semantics**: causality is an **extensional** relation holding between concrete events in space-time regardless of how we describe them, whereas logical/analytic connections hold strictly between linguistic descriptions or propositions. Describing an event as “the cause of B” creates a logical link to “B,” yet the underlying event undeniably caused B. Similarly, conceptual ties between desire-descriptions and action-descriptions do not prevent the underlying psychological state/onset from causing the movement.\n- **The Absence of Strict Psychological Laws:** Critics also argued that causation requires strict covering laws, which folk psychology lacks. Davidson replies that a singular causal statement (“R caused A”) entails only that there exists *some* strict law under *some* description—typically a physical or neurophysiological description—even if psychological generalizations remain irreducibly rough and normative (his **anomalous monism**).\n\n### 4. Structural Grounding: Danto’s Basic Actions\nDavidson’s causal picture pairs naturally with Arthur Danto’s analysis in “What We Can Do” (1963, *Journal of Philosophy* 60, 435–445). Whenever we perform a **mediated (non-basic) action** B *by* performing A (turning on the light *by* flipping the switch), the instrumental chain cannot regress infinitely for a finite agent. Danto proves that if we perform any actions at all, there must be **basic actions**—things we do directly without doing any prior action (such as moving a finger or raising an arm). Crucially, Danto rejects treating an internal “act of volition” as an even more basic antecedent mental action, since that would restart the regress. For Davidson, basic bodily movements serve as the core event-particulars whose causal consequences generate downstream action-descriptions.\n\n### 5. The Anti-Causalist Counteroffensive: Tanney (1995) and Glock (2014)\nContemporary neo-Wittgensteinians mount formidable challenges against Davidson’s synthesis:\n- **Deviant Causal Chains:** Even if a primary reason R genuinely causes movement A, A can fail to be an intentional action if the causal route bypasses agential guidance. In Davidson’s own nervous-climber example, a climber’s desire to drop his partner and belief that letting go will save him unnerve him so severely that his trembling hands involuntarily release the rope. R caused A, yet the climber did *not* let go intentionally. Trying to repair C2 by adding “caused in the right way” risks circularity—smuggling intentional rationality back into the causal condition.\n- **Julia Tanney (“Why Reasons May Not Be Causes,” 1995):** Tanney challenges Davidson’s leap from the explanatory “because” to efficient event-causation. She argues that beliefs and desires are not discrete billiard-ball occurrences pushing muscles; rather, the rational “because” situates an act within an intelligible pattern of commitments, dispositions, and normative accountability. Counterfactual and contextual relevance can distinguish operative reasons from idle ones without collapsing reasons into Humean physical causes.\n- **H.-J. Glock (“Reasons for Action,” 2014):** Glock attacks Davidson’s psychologism about reasons. In ordinary deliberation, my reason for opening an umbrella is the objective fact *that it is raining*, not an introspective belief-state inside my skull. Facts or normative considerations speaking in favor of an action are not dated mental events capable of exerting physical force. Rational explanation appeals to normative grounds recognized by a responsive agent, not mechanical push.\n\n### 6. Critical Synthesis\nDavidson’s reply to the Logical Connection Argument permanently demonstrated that conceptual relations between descriptions do not refute causalism, and his “because” challenge remains pressing whenever an agent acts amidst competing motives. Yet Tanney and Glock expose two genuine vulnerabilities: causalism struggles to specify non-deviant agential control in purely non-normative causal terms, and Davidson’s internalist equation of reasons with mental-state events obscures the normative, fact-involving character of practical deliberation. A complete account of human agency must preserve Davidson’s insight into real-world causal efficacy while acknowledging the irreducibly normative and non-deviant rational structure emphasized by Danto, Tanney, and Glock.',
        simpleAnswerHi:
          'इस 20-mark जवाब में Unit 1 के चारों लेखकों (Davidson, Danto, Tanney, Glock) को एक सूत्र में पिरोना जरूरी है। पहले समझाएँ कि Davidson ने C1 (pro-attitude + belief) और C2 (’because’ = causation) के जरिए पुराने anti-causalist consensus को कैसे तोड़ा। फिर उनका Logical Connection Argument पर जवाब दें: logical रिश्ते भाषा के descriptions के बीच होते हैं, जबकि causation दुनिया की concrete events के बीच extensional रिश्ता है; और इसी के साथ Danto का regress argument जोड़ें कि mediated actions के नीचे सीधे basic actions होने चाहिए। अंत में anti-causalist पलटवार रखें: Tanney कहती हैं कि rational ’because’ सिर्फ normative संदर्भ देता है, deviant causal chains दिखाती हैं कि causation अपने आप में पर्याप्त नहीं है, और Glock reasons को अंदरूनी मानसिक धक्के नहीं बल्कि normative facts मानते हैं—इस तरह संतुलित निष्कर्ष दें कि causalism जरूरी शर्त तो रह सकता है, पर normativity को पूरी तरह यांत्रिक नहीं बना सकता।',
        examinerNote:
          'A 20-mark script must integrate ALL FOUR Unit 1 readings (Davidson 2001, Danto 1963, Tanney 1995, Glock 2014), accurately reconstruct the Logical Connection reply (extensional events vs. descriptions), and analyze deviant causal chains.',
        sourceAnchor: 'Davidson (2001); Danto (1963); Tanney (1995); Glock (2014)'
      },
      {
        id: 'dse60_qa_3',
        unitNumber: 2,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Explain Wittgenstein’s “subtraction question” in Philosophical Investigations §621 and show how it undermines the volitionalist account of voluntary action.',
        questionHi:
          'Philosophical Investigations §621 में Wittgenstein के “subtraction question” को समझाएँ और दिखाएँ कि यह voluntary action के volitionalist सिद्धांत को कैसे तोड़ता है।',
        keyTermsToInclude: [
          'PI §621 Subtraction Question',
          'Volitionalism / Act of will',
          'Kinaesthetic sensation',
          'PI §615',
          'Surroundings and absence of surprise'
        ],
        answerOutline: [
          'Quote or accurately paraphrase PI §621.',
          'Identify the volitionalist/Jamesian temptation (inner act of will or kinaesthetic feeling).',
          'State Wittgenstein’s dilemma against inner willing (§§611–615).',
          'Specify what actually distinguishes voluntary action (context, non-surprise, non-observation) without falling into behaviorism.'
        ],
        modelAnswer:
          'In *Philosophical Investigations* §621, Ludwig Wittgenstein poses a diagnostic riddle: *“When ‘I raise my arm’, my arm goes up. And the problem arises: what is left over if I subtract the fact that my arm goes up from the fact that I raise my arm?”* Classical empiricists and William James answered that the missing remainder must be an internal mental **act of will** or a distinctive **kinaesthetic sensation** (feeling of innervation) that causes the arm to rise. Wittgenstein dismantles this volitionalist picture across §§611–628. First, if willing were a passive experience that simply occurs, I would be its spectator rather than its agent; conversely, if willing were itself a prior mental action causing the arm to move, we could ask what brings about the willing, generating an infinite regress. Hence his famous dictum in §615: *“Willing, if it is not to be a sort of wishing, must be the action itself.”* Second, no specific muscular sensation or inner effort reliably accompanies everyday voluntary actions like fluent speech or casually lifting one’s hand. Rejecting an inner causal remainder does *not*, however, reduce raising an arm to mere reflex rising. Rather, voluntariness lies in the **surrounding circumstances**, public practices, responsiveness to commands, and the characteristic absence of **observation** and **surprise** (§§627–628).',
        simpleAnswerHi:
          'PI §621 में Wittgenstein पूछते हैं कि अगर ’मैं अपना हाथ उठाता हूँ’ में से ’मेरा हाथ ऊपर जाता है’ घटा दें, तो पीछे क्या बचता है? William James और पुराने empiricists सोचते थे कि पीछे कोई अंदरूनी ’act of will’ या kinaesthetic feeling बचती है जो हाथ को धक्का देती है। Wittgenstein (§§611–615) दिखाते हैं कि अगर willing कोई passive feeling है तो वह agency नहीं है, और अगर वह खुद एक action है तो infinite regress बन जाएगा। Examiner यह जरूर देखेगा कि आप दोनों अतियों को खारिज करें—न तो कोई भूतिया अंदरूनी ट्रिगर है और न ही कच्चा behaviorism; बल्कि voluntary action की पहचान आसपास के हालात, बिना अवलोकन की जानकारी और हैरानी न होने (non-surprise) से होती है।',
        examinerNote:
          'Crucial check: candidates must explicitly deny both the Jamesian inner remainder AND crude behaviorism, grounding voluntariness in surroundings and non-observational non-surprise.',
        sourceAnchor: 'Wittgenstein (1991), Philosophical Investigations, §§611–628'
      },
      {
        id: 'dse60_qa_4',
        unitNumber: 2,
        tier: 'Advanced',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question:
          'How does Wittgenstein distinguish “cause” from “reason,” and how does this grammatical approach dissolve the traditional controversy between determinism and indeterminism in Cause and Effect (1976) and On the Freedom of Will (1993)?',
        questionHi:
          'Wittgenstein “cause” और “reason” में कैसे फर्क करते हैं, और Cause and Effect (1976) तथा On the Freedom of Will (1993) में उनका grammatical तरीका determinism बनाम indeterminism के पारंपरिक विवाद को कैसे dissolve करता है?',
        keyTermsToInclude: [
          'Intuitive causal awareness',
          'Inductive hypothesis vs. non-inductive reason',
          'Laws of nature vs. compulsion',
          'Predictability vs. coercion',
          'Indeterminism / randomness'
        ],
        answerOutline: [
          'Contrast Wittgenstein’s primitive causal reaction and empirical hypotheses in Cause and Effect (1976) with first-person reason-giving.',
          'Explain why reasons are non-inductive and normative, whereas causes belong to empirical regularity/tracking.',
          'Diagnose the determinist confusion in On the Freedom of Will (1993): equating natural laws and predictability with external compulsion.',
          'Diagnose the libertarian/indeterminist confusion: mistaking uncaused randomness for freedom.',
          'Conclude how grammatical therapy dissolves the pseudo-dilemma (referencing Scott 1996 / Verheggen 2017).'
        ],
        modelAnswer:
          'Across *Cause and Effect: An Intuitive Awareness* (1976, *Philosophia* 6, 409–425) and *On the Freedom of Will* (1993, *Philosophical Occasions*), Ludwig Wittgenstein dissolves both causalism about reasons and the metaphysical stalemate between determinism and indeterminism by examining how our concepts actually work in distinct language-games.\n\n### 1. Cause vs. Reason (*Cause and Effect*, 1976)\nWittgenstein challenges the purely Humean/Russellian picture of causation as mere inductive generalization over constant conjunctions. He notes that humans exhibit a primitive, non-inductive **“intuitive awareness”** of causes—for instance, immediately turning toward whatever bumped us or pulling back from a burn without testing statistical correlations. Even so, both primitive causal reactions and sophisticated scientific causal claims belong to an empirical, observational language-game: a causal hypothesis about what triggered an event can be verified or falsified by experiment. By sharp contrast, giving a **reason** for an action (as also highlighted by Michael Scott 1996 and Claudine Verheggen 2017, Ch. 1) is neither an inductive conjecture nor an introspective guess about neural causes. An agent possesses non-observational authority to avow her reason, which functions normatively to justify or render her conduct intelligible within shared human practices.\n\n### 2. Dissolving Determinism vs. Indeterminism (*On the Freedom of Will*, 1993)\nThis grammatical clarity exposes why the classical free-will debate misfires on both sides:\n- **The Determinist Confusion:** Hard determinists argue that if human actions are governed by laws of nature—and could in principle be predicted by an omniscient scientist—agents are compelled and cannot be free. Wittgenstein points out that this treats **laws of nature** as if they were cosmic policemen or iron chains forcing our hands. In reality, physical laws are descriptive regularities, not coercive forces. Moreover, **predictability does not equal compulsion**: a close friend accurately predicting what dessert I will order does not force me to order it; genuine compulsion involves threats, physical restraint, or irresistible pathology.\n- **The Indeterminist Confusion:** Libertarians who accept the determinist’s faulty equation (“caused = forced”) conclude that free will requires *uncaused*, physically undetermined choices. Wittgenstein counters that an uncaused, arbitrary swerve in decision-making would look like a random spasm or caprice, stripping the agent of intelligible rational ownership rather than conferring freedom.\n\n### 3. Grammatical Dissolution\nBy returning words like “free,” “compelled,” “cause,” and “decision” to their everyday contexts, Wittgenstein shows that the determinism–indeterminism dilemma rests on a category confusion between empirical predictability and practical coercion—dissolving the metaphysical paradox rather than picking one flawed pole.',
        simpleAnswerHi:
          'Cause and Effect (1976) में Wittgenstein बताते हैं कि हमारा cause का विचार आदिम, बिना अनुमान वाले स्वाभाविक रिएक्शन (जैसे धक्का लगने पर तुरंत मुड़कर देखना) और empirical जांच से आता है, जबकि किसी action का reason देना first-person normative बात है जिसके लिए inductive hypothesis की जरूरत नहीं होती। On the Freedom of Will (1993) में इसी grammatical तरीके से वे determinism और indeterminism दोनों का भ्रम तोड़ते हैं। Determinist यह गलती करता है कि वह प्राकृतिक नियमों (descriptive regularities) और predictability को जबरदस्ती (compulsion) समझ बैठता है, जबकि indeterminist uncaused randomness (तुक्के) को ही आजादी मान लेता है। Scott (1996) और Verheggen (2017) के हवाले से निष्कर्ष दें कि दोनों पक्ष अलग-अलग language-games को मिलाने की वजह से एक नकली दुविधा में फँसे हैं।',
        examinerNote:
          'Look for precise engagement with BOTH Cause and Effect (primitive causal reaction vs. non-inductive reasons) and On the Freedom of Will (laws ≠ compulsion; randomness ≠ freedom).',
        sourceAnchor: 'Wittgenstein (1976), Cause and Effect; Wittgenstein (1993), On the Freedom of Will'
      },
      {
        id: 'dse60_qa_5',
        unitNumber: 3,
        tier: 'Intermediate',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Contrast Donald Davidson’s view of actions as coarse-grained event-particulars with Charles Landesman’s thesis that actions are universals.',
        questionHi:
          'Actions को coarse-grained event-particulars मानने वाले Donald Davidson के नजरिए की तुलना Charles Landesman के इस सिद्धांत से करें कि actions universals हैं।',
        keyTermsToInclude: [
          'Event-particular',
          'Coarse-grained individuation',
          'Action-universal / Act-type',
          'Instantiation / Performance',
          'Causal efficacy'
        ],
        answerOutline: [
          'State Davidson’s particularism: actions are concrete, dated, unrepeatable event-particulars falling under many descriptions.',
          'State Landesman’s universalism: actions are repeatable act-types/properties exemplified by concrete performances.',
          'Highlight the central ontological tension: repeating “the same action” vs. serving as dated spatio-temporal causes.'
        ],
        modelAnswer:
          'In “Events as Particulars” (2001), Donald Davidson argues that individual actions are **concrete, unrepeatable, dated particulars**—a subclass of physical events occurring at specific times and places. Davidson’s individuation is **coarse-grained**: Jones’s moving his finger, flipping the switch, turning on the light, and alerting the prowler are numerically *one* concrete event-particular picked out by different causal descriptions. Treating actions as particulars allows them to stand directly as relata in singular causal statements (*e1 caused e2*) and as values of bound variables in action-sentences. By contrast, Charles Landesman in “Actions as Universals” (1969, *APQ* 6(3), 247–252) notes that ordinary speech routinely says two different agents—or the same agent on Monday and Tuesday—performed *“the same action”* (e.g., signing a treaty or opening a door). Landesman therefore distinguishes the **action** itself—a repeatable **universal** (act-type or property)—from an individual dated **performance** that exemplifies or instantiates that universal at a time. The core dialectical clash lies in causal and spatio-temporal agency: while Landesman cleanly accounts for shared, repeatable, and commanded act-types, Davidsonians object that abstract universals cannot shatter glass or occur “at noon,” forcing universalists to reintroduce concrete performances for causal explanation.',
        simpleAnswerHi:
          'Davidson (“Events as Particulars”) के अनुसार हर action समय और स्थान में घटने वाला एक ठोस, न दोहराया जाने वाला dated event-particular है; उनकी coarse-grained पहचान के तहत switch दबाना, light जलाना और prowler को सतर्क करना एक ही घटना के अलग-अलग descriptions हैं। इसके उलट Charles Landesman (1969) कहते हैं कि ’हाथ उठाना’ या ’चेक साइन करना’ एक दोहराए जाने वाला action-universal (act-type) है, जबकि किसी खास वक्त पर किया गया ठोस काम उसका performance या instantiation है। दोनों के बीच मुख्य टकराव यही है: Landesman यह आसानी से समझाते हैं कि दो लोग ’एक ही action’ कैसे कर सकते हैं, जबकि Davidson यह साफ दिखाते हैं कि ठोस शारीरिक घटनाएँ दुनिया में causes कैसे बनती हैं।',
        examinerNote:
          'Full credit requires accurately distinguishing Landesman’s “action (universal) vs. performance (instantiation)” from Davidson’s “one coarse-grained event-particular under multiple descriptions.”',
        sourceAnchor: 'Davidson (2001), Events as Particulars; Landesman (1969), Actions as Universals'
      },
      {
        id: 'dse60_qa_6',
        unitNumber: 3,
        tier: 'Expert',
        length: 'Medium',
        marksLabel: '10 Marks · 400–600 words',
        question:
          'Examine Helen Steward’s argument that actions are processes rather than events, and explain how David Charles’s distinction between processes (kinēseis) and activities (energeiai) refines the ontology of agency.',
        questionHi:
          'Helen Steward के इस तर्क की जाँच करें कि actions events नहीं बल्कि processes हैं, और समझाएँ कि David Charles का processes (kinēseis) और activities (energeiai) के बीच फर्क agency की ontology को कैसे निखारता है।',
        keyTermsToInclude: [
          'Processes vs. Events',
          'Imperfective paradox',
          'Agential steering / interruption',
          'Kinēsis (telic process)',
          'Energeia (atelic activity)'
        ],
        answerOutline: [
          'Present Steward’s critique of Davidsonian event-particularism.',
          'Reconstruct the imperfective paradox (“was V-ing” without “V-ed”) and ongoing agential control.',
          'Present the event-theorist’s reply (partial completed events) and Steward’s rejoinder.',
          'Introduce David Charles’s (2018) Aristotelian refinement separating processes (kinēseis) from activities (energeiai).',
          'Synthesize how process + activity captures temporal unfolding and teleology.'
        ],
        modelAnswer:
          'In “Actions as Processes” (*Philosophical Perspectives* 26(1), 2012, 373–388), Helen Steward challenges the Davidsonian orthodoxy that actions are **events**. For Steward, events (especially accomplishments) are closed, completed wholes that exist only with fixed temporal boundaries. By contrast, human actions are fundamentally **processes**—dynamic, ongoing unfoldings that occur over intervals and can be guided, altered, or interrupted in real time.\n\n### 1. Steward’s Imperfective Paradox Argument\nSteward anchors her ontology in the **imperfective paradox** of progressive aspect: the sentence *“Mary is building a house”* or *“Mary is crossing the street”* can be genuinely true at noon even if Mary is hit by a cyclist at 12:01 and *never* builds the house or crosses the street. Since no completed “house-building event” or “street-crossing event” ever occurred, an event-only ontology struggles to identify what Mary was doing. An event-theorist might reply that Mary completed a shorter event, such as “laying three bricks” or “stepping three paces.” Steward rejoins that reducing her action to those truncated accidental outcomes erases the **teleological unity** and **ongoing agential steering** of what she was actually doing. Only a **process**—which is wholly in progress while underway and vulnerable to interruption before its completion—captures live agency.\n\n### 2. David Charles’s Aristotelian Refinement (2018)\nIn “Processes, Activities, and Actions” (2018), David Charles deepens this anti-Davidsonian turn by recovering Aristotle’s crucial tripartite distinctions among **processes (*kinēseis*)**, **activities (*energeiai*)**, and **actions**:\n- **Processes (*kinēseis*):** Goal-directed changes oriented toward an external *telos* or endpoint (such as walking to the market or building a house). A process is essentially *incomplete* while it is going on; once its endpoint is reached, the process ceases.\n- **Activities (*energeiai*):** Atelic doings whose end is internal to their exercise (such as seeing, thinking, enjoying, or living). At every moment that one is thinking or seeing, one has already achieved the activity—it does not await a future finish line to be complete.\n\n### 3. Significance for Action Ontology\nCharles warns against flattening all actions into either instantaneous Davidsonian events or a single uniform mold of incomplete *kinēseis*. Human agency spans both: bodily production and locomotion exhibit processive teleology susceptible to Steward’s interruption cases, whereas contemplative, perceptual, and expressive exercises of rational capacities exhibit the immediate actuality of *energeia*. Together, Steward and Charles shift action ontology from static four-dimensional event-blocks to dynamic, teleologically structured agency.',
        simpleAnswerHi:
          'Helen Steward (2012) Davidson के event-particularism पर हमला करते हुए कहती हैं कि completed events बंद टुकड़ों की तरह होते हैं, जबकि मानवीय actions समय के साथ खुलने वाली dynamic processes हैं। उनका मुख्य हथियार imperfective paradox है: ’Mary घर बना रही है’ तब भी सच होता है जब काम बीच में रुक जाए और घर कभी पूरा न हो; event-theorists के ’छोटा completed event’ वाले जवाब को वे इसलिए खारिज करती हैं क्योंकि वह Mary का इरादा था ही नहीं। आगे David Charles (2018) अरस्तू के सहारे इसे और बारीक बनाते हैं: वे लक्ष्य तक पहुँचने से पहले अधूरे रहने वाले processes (kinēseis, जैसे घर बनाना) और हर पल में पूर्ण रहने वाले activities (energeiai, जैसे देखना या सोचना) में फर्क करते हैं। इस तरह process और activity मिलकर मानवीय agency के समय में फैलाव और उद्देश्य दोनों को बेहतर पकड़ते हैं।',
        examinerNote:
          'Ensure both Steward’s imperfective paradox and Charles’s exact Aristotle-derived distinction (telic kinēsis vs. complete-at-every-instant energeia) are sharply articulated.',
        sourceAnchor: 'Steward (2012), Actions as Processes; Charles (2018), Processes, Activities, and Actions'
      },
      {
        id: 'dse60_qa_7',
        unitNumber: 4,
        tier: 'Basic',
        length: 'Short',
        marksLabel: '5 Marks · 150–250 words',
        question:
          'Distinguish between a “justification” and an “excuse” in J. L. Austin’s “A Plea for Excuses,” and explain the meaning of his principle “no modification without aberration.”',
        questionHi:
          'J. L. Austin के “A Plea for Excuses” में “justification” और “excuse” के बीच अंतर करें, और उनके सिद्धांत “no modification without aberration” का अर्थ समझाएँ।',
        keyTermsToInclude: [
          'Justification',
          'Excuse',
          'No modification without aberration',
          'Trouser-word',
          'Mistake vs. accident'
        ],
        answerOutline: [
          'Contrast justification (accepting responsibility, defending the act as right/permissible) with excuse (admitting the act was bad, mitigating/denying responsibility).',
          'Illustrate briefly (e.g., self-defense vs. mistake/accident).',
          'Explain “no modification without aberration” and the trouser-word function of adverbs like “voluntarily.”'
        ],
        modelAnswer:
          'In “A Plea for Excuses” (1970, *Philosophical Papers*, pp. 175–204), J. L. Austin argues that studying breakdowns of action reveals more about human agency than abstract speculation about “freedom.” He begins by separating **justifications** from **excuses**. In a **justification**, an agent accepts full responsibility for doing A and argues that, under the circumstances, doing A was right, good, or permissible (for example, killing an attacker in genuine self-defense). In an **excuse**, by contrast, the agent concedes that doing A was bad, wrong, or undesirable, yet denies or mitigates responsibility by pleading that she acted unwillingly, *by mistake* (misidentifying the target), *by accident* (a mishap in execution), *inadvertently*, or under duress. Closely tied to this is Austin’s principle **“no modification without aberration”**: in ordinary English, we do not add modifiers like *“voluntarily”* or *“intentionally”* to normal everyday acts (“I sat down at my desk voluntarily”) unless some abnormality, suspicion, or possible excuse is in view. Consequently, terms like “voluntarily” behave as **trouser-words**—their working meaning is governed negatively by the specific aberrations (force, reflex, mistake, accident) they exclude, rather than by naming a hidden inner mental act of volition.',
        simpleAnswerHi:
          '“A Plea for Excuses” (1970) में Austin दिखाते हैं कि आम बोलचाल के breakdown हमें agency के बारे में abstract बहसों से ज्यादा सिखाते हैं। Justification में agent काम की पूरी जिम्मेदारी लेता है और कहता है कि हालात के हिसाब से वह काम सही या जायज था (जैसे आत्मरक्षा), जबकि excuse में वह मानता है कि काम गलत या बुरा था पर गलती, हादसे या दबाव (mistake, accident, duress) के कारण उसकी पूरी जिम्मेदारी नहीं बनती। इसी के साथ ’no modification without aberration’ का मतलब है कि हम ’voluntarily’ या ’intentionally’ जैसे शब्द हर सामान्य काम के साथ नहीं लगाते, बल्कि तभी लगाते हैं जब कुछ अजीब या गड़बड़ होने का शक हो—इसलिए ये शब्द trouser-words की तरह खास तरह की खराबियों को बाहर करके अपना अर्थ पाते हैं।',
        examinerNote:
          'Reward clear preservation of the justification/excuse polarity and accurate explanation of trouser-words under “no modification without aberration.”',
        sourceAnchor: 'Austin (1970), A Plea for Excuses, Philosophical Papers, pp. 175–204'
      },
      {
        id: 'dse60_qa_8',
        unitNumber: 4,
        tier: 'Advanced',
        length: 'Long',
        marksLabel: '20 Marks · 900–1,200 words',
        question:
          '“Does the semantic analysis of action-verbs and adverbs hold the key to ontology?” Critically examine Davidson’s existential event-quantification in “Logical Form of Action-Sentences,” the extension/intension asymmetry of intentional modifiers, and J. L. Austin’s ordinary-language challenge in “A Plea for Excuses.”',
        questionHi:
          '“क्या action-verbs और adverbs का semantic विश्लेषण ontology की कुंजी रखता है?” Davidson के “Logical Form of Action-Sentences” में existential event-quantification, intentional modifiers के extension/intension फर्क, और “A Plea for Excuses” में J. L. Austin की ordinary-language चुनौती की आलोचनात्मक समीक्षा करें।',
        keyTermsToInclude: [
          'Variable polyadicity',
          'Existential event quantification (∃e)',
          'Adverb-dropping / Conjunction elimination',
          'Extension vs. Intension',
          'Referential opacity',
          'No modification without aberration',
          'Trouser-words'
        ],
        answerOutline: [
          'Introduction: The linguistic turn in action theory—using verb/adverb semantics to adjudicate action ontology.',
          'Davidson’s logical puzzle: adverb-dropping entailments and the failure of fused predicates or variable polyadicity.',
          'Davidson’s event-quantification solution (∃e) and Quinean ontological commitment to event-particulars.',
          'The Extension vs. Intension boundary: why extensional adverbs attach transparently to e whereas “intentionally” creates referential opacity.',
          'Austin’s ordinary-language counter-perspective: “A Plea for Excuses,” justification vs. excuse, mistake vs. accident, and “no modification without aberration.”',
          'Evaluation: What semantics succeeds in proving about event-ontology vs. why bare extensional events cannot exhaust human action-identity.'
        ],
        modelAnswer:
          '### 1. Introduction: From Grammar to Ontology\nA central question of DSE 60 (Unit 4 and Learning Outcomes 3–4) is whether dissecting the logical and ordinary grammar of action-verbs and adverbs unlocks the metaphysical nature of human actions. Donald Davidson answers emphatically yes through formal truth-conditional semantics, whereas J. L. Austin cautions that real-world action-modifiers obey nuanced pragmatic and normative asymmetries that resist flat formal reduction.\n\n### 2. Davidson’s Semantic Puzzle: Adverb-Dropping and Variable Polyadicity\nConsider the inference from *(1) “Jones buttered the toast slowly, in the bathroom, with a knife, at midnight”* to *(2) “Jones buttered the toast slowly”* and *(3) “Jones buttered the toast.”* Clearly (1) logically entails (2) and (3). Yet naive first-order predicate logic cannot validate this simple inference:\n- If we fuse the adverbs into the verb as a brand-new primitive predicate—`ButteredSlowlyInBathroom(Jones, toast)`—it bears no formal logical link to `Buttered(Jones, toast)`, blocking valid deduction.\n- If instead we expand the verb’s argument places to accommodate modifiers—`Buttered(Jones, toast, manner, place, instrument, time)`—we confront **variable polyadicity**. Because English permits an indefinitely large number of adverbial modifiers, the verb has no fixed arity, and dropping argument slots is not a valid rule in classical predicate logic.\n\n### 3. Davidson’s Solution: Existential Event Quantification (∃e)\nIn “The Logical Form of Action Sentences” (2001), Davidson solves variable polyadicity by treating action-verbs as containing an implicit existential quantifier over **events**:\n`∃e (Buttered(Jones, toast, e) ∧ Slowly(e) ∧ In(bathroom, e) ∧ With(knife, e) ∧ At(midnight, e))`.\nEvery extensional adverbial modifier becomes a separate conjunct predicated of the single concrete event *e*. Immediately, **adverb-dropping** reduces to standard **conjunction elimination (`A ∧ B ⊢ A`)**. Crucially, this semantic exercise carries direct ontological weight: following Quine’s maxim (“to be is to be the value of a bound variable”), validating everyday adverbial inferences *commits* us to an ontology of concrete, unrepeatable **event-particulars**—forging the direct bridge between Unit 4 semantics and Unit 3 ontology.\n\n### 4. Extension and Intension of Action-Words: The Limits of Transparency\nYet not all adverbs behave like “in the bathroom” or “at midnight.” Suppose Jones’s flipping the switch is numerically identical with Jones’s alerting the prowler (one event *e*). Replacing “flipped the switch” with “alerted the prowler” in *“Jones flipped the switch at midnight”* preserves truth: **extensional** modifiers apply transparently to the concrete event *e* regardless of description. By contrast, consider **“intentionally”** or **“deliberately”**: *“Jones flipped the switch intentionally”* is TRUE, whereas *“Jones alerted the prowler intentionally”* is FALSE! Thus, intentionality modifiers create **intensional (referentially opaque)** contexts. They cannot be modeled as simple predicates `Intentionally(e)` of a bare event; they evaluate the event *under a description* linked to the agent’s beliefs and pro-attitudes. (This also illuminates DSE 60’s *Rashomon* exercise: one physical encounter yields competing action-identities depending on the intentional descriptions and sense-framings invoked.) Consequently, as Learning Outcome 4 underscores, humanly meaningful action-identity cannot be divorced entirely from intentional description and adverbial modality.\n\n### 5. J. L. Austin’s Ordinary-Language Challenge (*A Plea for Excuses*, 1970)\nWhile Davidson uses formal logic to uncover event-variables, J. L. Austin’s “A Plea for Excuses” (1970, *Philosophical Papers*, pp. 175–204) mines ordinary speech to show that action-adverbs are far richer—and less uniform—than truth-functional conjuncts:\n- **Justifications vs. Excuses:** Justifications accept responsibility while defending the act as warranted; excuses admit the act was bad while mitigating culpability.\n- **Fine-Grained Adverbial Breakdowns:** Austin’s donkey example separates *“by mistake”* (aiming at your neighbor’s donkey thinking it is yours—an error in identification) from *“by accident”* (aiming at yours and hitting his when the gun slips or the donkey moves—a mishap in execution). Likewise, acting *intentionally*, *deliberately*, and *on purpose* diagnose distinct facets of attention, planning, and care.\n- **“No Modification Without Aberration” & Trouser-Words:** In everyday life, we do not say “I walked voluntarily” unless something suspect or aberrant prompts the qualification. Modifiers like “voluntarily” act as **trouser-words**: their content comes negatively from the abnormal failures (duress, reflex, mistake, accident) they rule out, undermining philosophical myths that every normal action contains a uniform inner state or property called “voluntariness.”\n\n### 6. Critical Synthesis\nDoes the semantic analysis of verbs and adverbs hold the key to ontology? Davidson proves that formal semantics powerfully motivates an ontology of concrete events for *extensional* modification and causal reporting. However, both the intensional opacity of “intentionally” and Austin’s excavation of excuses show that semantics does *not* reveal bare, description-free actions that capture everything meant by human agency. Formal event-quantification maps the extensional skeleton of happenings, while intensional descriptions and Austinian adverbial distinctions chart the normative, epistemic, and responsible flesh of human action.',
        simpleAnswerHi:
          'इस 20-mark निबंध को तीन साफ चरणों में बाँटकर लिखना चाहिए। पहले, Davidson की semantic समस्या रखें: action-sentences में अनगिनत adverbs जुड़ने (variable polyadicity) से fixed-arity predicates फेल हो जाते हैं, इसलिए Davidson existential event quantification (∃e) लाते हैं जिससे adverb-dropping सीधे conjunction elimination से valid होता है और Quine के नियम से हमारी ontology में concrete event-particulars जुड़ जाते हैं। दूसरे, extension बनाम intension की सीमा स्पष्ट करें: ’in the bathroom’ जैसे extensional adverbs तो e पर सीधे लग जाते हैं, पर ’intentionally’ referentially opaque (intensional) है जहाँ एक ही event का दूसरा नाम रखने से truth-value बदल जाता है। तीसरे, Austin की चुनौती जोड़ें: justification बनाम excuse, mistake बनाम accident और ’no modification without aberration’ (trouser-words) दिखाते हैं कि adverbs कोई एक जैसी अंदरूनी चीज़ नहीं बताते। निष्कर्ष में संतुलित राय दें कि formal semantics हमें event-ontology के मजबूत कारण देता है, लेकिन मानवीय agency की पूरी गहराई के लिए Austin की व्यावहारिक और normative भाषा-समझ भी उतनी ही जरूरी है।',
        examinerNote:
          'Top-tier essays must move seamlessly through all three stages: (1) Davidson’s variable polyadicity and ∃e conjunction elimination, (2) extensional transparency vs. intensional opacity under co-referential descriptions, and (3) Austin’s justification/excuse, mistake/accident, and “no modification without aberration” critique.',
        sourceAnchor: 'Davidson (2001), Logical Form of Action Sentences; Austin (1970), A Plea for Excuses'
      }
    ]
  }
};

export default suite;
