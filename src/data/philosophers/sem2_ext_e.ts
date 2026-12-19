import type { PhilosopherProfile } from '../../types/philosopher';

export const SEM2_EXT_E_PHILOSOPHERS: PhilosopherProfile[] = [
  // =========================================================================
  // 61. JEAN-PAUL SARTRE
  // =========================================================================
  {
    id: 's2_p61',
    semester: 2,
    name: 'Jean-Paul Sartre',
    era: '1905–1980 CE (20th-Century Continental Philosophy)',
    region: 'Paris, France',
    tradition: 'Western',
    school: 'Atheistic Existentialism & Phenomenology',
    tagline: 'The philosopher of radical freedom who argued that we have no built-in script—we invent who we are through our choices.',
    taglineHi: 'Radical freedom के वे दार्शनिक जिन्होंने कहा कि हमारी ज़िंदगी की कोई बनी-बनाई script नहीं है—हम अपने choices से खुद को बनाते हैं।',
    relatedCourses: [
      { courseId: 'sem2_ge_7', code: 'GE 7', title: 'Exploring Philosophy Through Films' },
      { courseId: 'sem2_sbc_7', code: 'SBC 7', title: 'Existential Philosophy and Therapeutic Practice' },
      { courseId: 'sem3_dse_41', code: 'DSE 41', title: 'Meaning of Life' },
      { courseId: 'sem4_dse_51', code: 'DSE 51', title: 'Debates in Continental Philosophy' },
    ],
    lifeAndContext:
      'Born in Paris, Jean-Paul Sartre grew up surrounded by books in his grandfather’s library and trained at the prestigious École Normale Supérieure, where he began his lifelong intellectual partnership with Simone de Beauvoir. After studying phenomenology in Berlin in 1933–34, he blended Edmund Husserl’s careful study of experience and Martin Heidegger’s ontology into a bold philosophy of human freedom. During World War II, Sartre was drafted into the French army, captured by German forces, and kept in a prisoner-of-war camp before returning to Paris to write and edit the journal *Les Temps Modernes*. Working out of lively Left Bank cafés like Café de Flore, he became the public face of post-war existentialism, using novels, plays, essays, and political activism to bring philosophy straight into everyday life.',
    lifeAndContextHi:
      'Jean-Paul Sartre का जन्म Paris में हुआ और उनका बचपन अपने नाना की library में किताबों के बीच बीता। वे मशहूर École Normale Supérieure में पढ़े, जहाँ Simone de Beauvoir के साथ उनकी ज़िंदगी भर की intellectual partnership शुरू हुई। 1933–34 में Berlin जाकर phenomenology पढ़ने के बाद उन्होंने Edmund Husserl और Martin Heidegger के विचारों को मिलाकर इंसानी आज़ादी का एक दमदार दर्शन तैयार किया। Second World War के दौरान वे French सेना में गए, पकड़े गए और German POW camp में रहे, फिर Paris लौटकर *Les Temps Modernes* जैसी पत्रिका निकाली और Café de Flore जैसे cafés में लिखते हुए post-war existentialism का सबसे मशहूर चेहरा बन गए।',
    majorWorks: [
      {
        title: 'Nausea (La Nausée)',
        yearOrEra: '1938',
        easySummary:
          'This philosophical novel follows Antoine Roquentin, an ordinary historian who suddenly feels a dizzying disgust when he realizes everyday objects—like a tree root—have no necessary reason to exist. It vividly introduces the existential experience of *contingency*: things simply *are*, without any hidden cosmic guarantee.',
        easySummaryHi:
          'यह philosophical novel Antoine Roquentin की कहानी है, जिसे अचानक एक पेड़ की जड़ जैसी आम चीज़ों को देखकर अजीब बेचैनी होने लगती है क्योंकि उसे समझ आता है कि उनके होने की कोई ज़रूरी वजह नहीं है। यह किताब *contingency* के एहसास को बड़े आसान तरीके से दिखाती है—चीज़ें बस *हैं*, उनके पीछे कोई पक्का cosmic plan नहीं है।',
      },
      {
        title: 'Being and Nothingness (L’Être et le Néant)',
        yearOrEra: '1943',
        easySummary:
          'Sartre’s monumental treatise maps human consciousness as a kind of freedom and “nothingness” that stands apart from solid, fixed objects. Through unforgettable portraits like the café waiter and the person peering through a keyhole, he explores *Bad Faith* (*mauvaise foi*), anguish, and how other people’s gaze shapes our self-image.',
        easySummaryHi:
          'Sartre की यह सबसे बड़ी किताब इंसानी consciousness को एक ऐसी आज़ादी और “nothingness” के रूप में समझाती है जो जड़ चीज़ों से अलग है। Café के waiter और keyhole से झाँकने वाले इंसान जैसे यादगार examples से वे *Bad Faith* (*mauvaise foi*), anguish और दूसरों की नज़रों का हमारे ऊपर असर दिखाते हैं।',
      },
      {
        title: 'No Exit (Huis Clos)',
        yearOrEra: '1944',
        easySummary:
          'Three strangers are locked together forever in a plain drawing room that turns out to be Hell—no fire, no torture instruments, only relentless mutual judgment. The play dramatizes Sartre’s famous line “Hell is other people,” showing how trapped we feel when we let others define our whole identity.',
        easySummaryHi:
          'इस नाटक में तीन अजनबी लोग एक साधारण से कमरे में हमेशा के लिए बंद कर दिए जाते हैं, जहाँ न आग है न यातना के औज़ार—सिर्फ़ एक-दूसरे की लगातार judge करने वाली नज़रें हैं। यह नाटक “Hell is other people” वाली मशहूर बात का मतलब दिखाता है: जब हम दूसरों को अपनी पहचान तय करने देते हैं, तो रिश्ता जेल जैसा लगने लगता है।',
      },
      {
        title: 'Existentialism Is a Humanism (L’existentialisme est un humanisme)',
        yearOrEra: '1946',
        easySummary:
          'Adapted from a packed public lecture in Paris, this short, punchy defense of existentialism replies to critics who called Sartre’s philosophy gloomy and selfish. It introduces his slogan *Existence precedes essence* and insists that freedom creates universal moral responsibility rather than excuse-making.',
        easySummaryHi:
          'Paris के खचाखच भरे public lecture पर आधारित इस छोटी सी किताब में Sartre उन आलोचकों को जवाब देते हैं जो existentialism को निराशावादी कहते थे। इसी में उनका मशहूर सूत्र *Existence precedes essence* आता है और वे साफ कहते हैं कि आज़ादी हमें बहाने बनाने का नहीं, बल्कि ज़िम्मेदारी लेने का हक देती है।',
      },
    ],
    coreIdeas:
      'Sartre starts with a striking contrast: a paper-knife is designed *before* it is made, so its purpose comes first, whereas a human being shows up on stage *first* and only later defines who they are by acting. Because Sartre is an atheist, he rejects the idea of a fixed “human nature” handed down from heaven or biology; we are thrown into the world completely free and completely accountable for our choices. That freedom feels thrilling in theory, yet deeply unsettling in practice, tempting us to hide behind jobs, traditions, or excuses—what he calls *Bad Faith* (*mauvaise foi*). In cinema, therapy, and everyday moral life, Sartre challenges us to stop pretending our hands are tied and own the person we are actively becoming.',
    coreIdeasHi:
      'Sartre एक बहुत ही आसान उदाहरण से शुरुआत करते हैं: एक paper-knife बनने से *पहले* उसका मकसद तय होता है, लेकिन इंसान पहले दुनिया में आ जाता है और बाद में अपने कामों से तय करता है कि वह क्या है। Atheist होने के कारण वे ऊपर से दी गई किसी fixed “human nature” को नहीं मानते—हम पूरी तरह आज़ाद हैं और अपने हर फैसले के खुद ज़िम्मेदार हैं। यह आज़ादी सुनने में अच्छी लगती है, लेकिन असल ज़िंदगी में डरावनी होती है, इसलिए हम नौकरी, समाज या किस्मत के बहाने बनाकर छिपने लगते हैं—जिसे Sartre *Bad Faith* (*mauvaise foi*) कहते हैं। Films, therapy और रोज़मर्रा की ज़िंदगी में वे हमें यही सिखाते हैं कि बहाने छोड़कर अपने फैसलों की पूरी ज़िम्मेदारी उठाओ।',
    majorConcepts: [
      {
        term: 'Existence Precedes Essence',
        plainMeaning:
          'A pair of scissors is built with a clear purpose already decided before it exists; humans are the opposite. You are born first without a finished instruction manual, and your daily choices gradually write your “essence.”',
        deepSignificance:
          'This formula reverses centuries of classical essentialism from Plato and Aristotle to Christian theology, which grounded human value in a pre-existing nature or divine blueprint. For Sartre, denying any fixed human nature makes ethics a creative project of *self-invention* rather than discovering a pre-set role.',
        simpleHi:
          'कैंची बनने से पहले ही तय होता है कि वह काटने के काम आएगी, पर इंसान के साथ इसका उल्टा है—पहले हम पैदा होते हैं, फिर अपने choices से अपनी पहचान बनाते हैं। Plato और पुराने धर्मों की उस सोच को, जिसमें एक fixed “human nature” मानी जाती थी, Sartre ने बिल्कुल पलट दिया। इसलिए उनके मुताबिक़ हम बने-बनाए नहीं हैं, बल्कि खुद अपने आप को गढ़ते हैं।',
      },
      {
        term: 'Being-in-Itself (En-soi) & Being-for-Itself (Pour-soi)',
        plainMeaning:
          'A rock or coffee cup is simply what it is—solid, complete, and unchanging (*en-soi*). Human consciousness is always aware of itself, imagining possibilities and changing over time (*pour-soi*), like an open canvas rather than a finished statue.',
        deepSignificance:
          'This dualism is the ontological backbone of *Being and Nothingness*. *Pour-soi* introduces “nothingness” (*néant*) into the world—the gap between who I am right now and who I might become—which is what makes questioning, negation, desire, and freedom possible.',
        simpleHi:
          'एक पत्थर या कप बस वही है जो वह है—पक्का और न बदलने वाला (*en-soi*)। इंसानी consciousness (*pour-soi*) इससे अलग है क्योंकि वह खुद को देख सकती है, नए सपने सोच सकती है और बदल सकती है। इसी खाली जगह या *nothingness* (*néant*) की वजह से इंसान के पास सवाल पूछने, मना करने और आज़ाद फैसले लेने की ताकत होती है।',
      },
      {
        term: 'Bad Faith (Mauvaise Foi)',
        plainMeaning:
          'Imagine a café waiter acting so robotically like “the waiter” that he pretends he has no freedom outside his uniform, or someone blaming “my anger” or “society” for a choice they really made. *Bad Faith* is lying to yourself to dodge the scary weight of being free.',
        deepSignificance:
          'Unlike Freudian repression, which relies on a separate unconscious censor, Sartre argues *Bad Faith* happens inside a single unified consciousness that simultaneously knows and conceals its own freedom. It confuses our *facticity* (fixed past, body, situation) with our *transcendence* (open future possibilities).',
        simpleHi:
          'जैसे कोई café waiter इस तरह machine बनकर काम करे मानो उसके पास uniform से बाहर कोई आज़ादी ही नहीं, या हम कह दें “क्या करूँ, मेरा गुस्सा ही ऐसा है”—यही *Bad Faith* (*mauvaise foi*) है। Freud की unconscious वाली सोच से अलग, Sartre कहते हैं कि इसमें हम खुद ही जानते हुए खुद से झूठ बोलते हैं ताकि आज़ादी की ज़िम्मेदारी से बच सकें। इसमें इंसान अपनी *facticity* (हालात) को ही अपनी पूरी किस्मत मान लेता है।',
      },
      {
        term: 'Radical Freedom & Anguish (Angoisse)',
        plainMeaning:
          'Standing on a cliff edge, you are not just scared of slipping—you realize nothing stops you from jumping except your own choice. That dizzying feeling of being totally free, with nobody else to blame, is *anguish* (*angoisse*).',
        deepSignificance:
          'Drawing on Søren Kierkegaard, Sartre distinguishes *fear* (directed at an outside threat) from *anguish* (awareness of my own freedom and responsibility). Even refusing to choose counts as a choice, which is why Sartre claims we are “condemned to be free” (*condamné à être libre*).',
        simpleHi:
          'पहाड़ के किनारे खड़े होने पर डर सिर्फ़ गिरने का नहीं होता, बल्कि यह एहसास भी डराता है कि कूदने या न कूदने का फैसला सिर्फ़ मेरा है। इसी चक्कर आने वाले एहसास को *anguish* (*angoisse*) कहते हैं। Sartre कहते हैं कि चुनने से मना करना भी एक चुनाव ही है—इसीलिए हम आज़ाद होने के लिए मजबूर (“condemned to be free”) हैं।',
      },
      {
        term: 'The Look (Le Regard) & Being-for-Others',
        plainMeaning:
          'When you peek through a keyhole and suddenly hear footsteps behind you, you abruptly feel frozen into an object—a “peeping Tom”—in someone else’s eyes. Other people’s gaze instantly turns us from free subjects into judged characters.',
        deepSignificance:
          'Sartre’s analysis of *le regard* introduces a third mode of being, *Being-for-Others* (*pour-autrui*), and grounds his phenomenological account of shame and intersubjectivity. Instead of proving other minds through abstract logic, we discover them directly whenever we feel looked at, exposed, or objectified.',
        simpleHi:
          'मान लीजिए आप किसी दरवाज़े के keyhole से झाँक रहे हैं और अचानक पीछे किसी के कदमों की आवाज़ आए—तुरंत आपको लगेगा कि उसकी नज़र में आप एक “चोरी से झाँकने वाले” object बन गए। यही *The Look* (*le regard*) है। Sartre कहते हैं कि दूसरों के मन को हम तर्क से नहीं, बल्कि शर्म और नज़रों के इस सीधे अनुभव (*Being-for-Others*) से महसूस करते हैं।',
      },
    ],
    contributions:
      'Sartre reshaped 20th-century philosophy, literature, film theory, and existential psychotherapy by showing that abstract ontology speaks directly to love, guilt, political commitment, and everyday self-deception. His ideas deeply influenced Simone de Beauvoir’s feminist existentialism, Frantz Fanon’s anti-colonial thought, and clinical therapists such as Irvin D. Yalom and R. D. Laing. Even later French thinkers who pushed back against him—like Michel Foucault and Jacques Derrida—built their philosophies largely by debating Sartre’s huge focus on the free conscious subject. Today, whenever a movie asks whether a character can outrun their label or choose authentically against social pressure, Sartre’s fingerprints are all over the screen.',
    contributionsHi:
      'Sartre ने 20वीं सदी की philosophy, साहित्य, film theory और existential therapy की दिशा बदल दी, क्योंकि उन्होंने दिखाया कि गहरे दार्शनिक सवाल सीधे प्यार, अपराधबोध, राजनीति और रोज़ के बहानों से जुड़े हैं। उनके विचारों ने Simone de Beauvoir के feminism, Frantz Fanon के anti-colonial विचारों और Irvin D. Yalom जैसे therapists पर गहरा असर डाला। यहाँ तक कि बाद में उनसे असहमत होने वाले Michel Foucault और Jacques Derrida जैसे thinkers ने भी अपनी बहसें Sartre के इर्द-गिर्द ही शुरू कीं। आज जब भी कोई फिल्म यह सवाल उठाती है कि क्या इंसान समाज का ठप्पा तोड़कर अपनी असली ज़िंदगी चुन सकता है, तो वहाँ Sartre की सोच साफ दिखाई देती है।',
    trivia: [
      'In 1964, Sartre was awarded the Nobel Prize in Literature and famously turned it down—stating that a writer should never allow himself to be transformed into an institution.',
      'At the grueling 1929 *agrégation* philosophy exam in France, Sartre placed first and Simone de Beauvoir placed second—making them the youngest woman and one of the most celebrated duos in the history of the exam.',
      'Sartre once noticed his philosophical partner Simone de Beauvoir’s friend Raymond Aron pointing at an apricot cocktail in a Paris bar and saying, “You can make philosophy out of this cocktail!”—a moment that sparked Sartre’s obsession with phenomenology.',
    ],
    triviaHi: [
      '1964 में Sartre को Literature का Nobel Prize मिला था, लेकिन उन्होंने इसे लेने से मना कर दिया—उनका कहना था कि किसी लेखक को खुद को एक “institution” नहीं बनने देना चाहिए।',
      '1929 के कठिन French *agrégation* philosophy exam में Sartre पहले और Simone de Beauvoir दूसरे नंबर पर आईं—उस ज़माने की सबसे चर्चित intellectual जोड़ी।',
      'एक बार Paris के bar में उनके दोस्त Raymond Aron ने एक apricot cocktail की तरफ इशारा करके कहा था कि phenomenology से तो तुम इस cocktail पर भी philosophy लिख सकते हो—इसी पल ने Sartre को phenomenology की तरफ खींच लिया।',
    ],
    memorableQuote: {
      text: 'Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.',
      source: 'Existentialism Is a Humanism (1946)',
    },
  },

  // =========================================================================
  // 62. IRVIN D. YALOM
  // =========================================================================
  {
    id: 's2_p62',
    semester: 2,
    name: 'Irvin D. Yalom',
    era: '1931–Present (Contemporary Existential Psychiatry)',
    region: 'Washington, D.C. & Stanford, United States',
    tradition: 'Western',
    school: 'Existential Psychotherapy & Group Therapy',
    tagline: 'The psychiatrist who turned existential philosophy’s deepest fears—death, freedom, isolation, and meaning—into a compassionate path to healing.',
    taglineHi: 'वे psychiatrist जिन्होंने death, freedom, isolation और meaning जैसे existential डरों को समझकर इलाज और सुकून का रास्ता बनाया।',
    relatedCourses: [
      { courseId: 'sem2_sbc_7', code: 'SBC 7', title: 'Existential Philosophy and Therapeutic Practice' },
    ],
    lifeAndContext:
      'Born on June 13, 1931, in Washington, D.C., Irvin D. Yalom grew up as the son of Russian-Jewish immigrants who ran a small neighborhood grocery store, living in a cramped apartment right above it. Finding refuge from tough streets in classic novels and philosophy, he went on to study medicine and psychiatry before joining the faculty of Stanford University, where he became Professor Emeritus of Psychiatry. Rather than treating patients only as sets of broken brain chemicals or rigid childhood diagnoses, Yalom turned to thinkers like Nietzsche, Kierkegaard, Sartre, and Heidegger to understand everyday human suffering. Over more than six decades of clinical practice, teaching, and storytelling, he transformed existential psychotherapy into a warm, human-to-human craft practiced around the world.',
    lifeAndContextHi:
      'Irvin D. Yalom का जन्म 13 जून 1931 को Washington, D.C. में हुआ। वे Russian-Jewish immigrants के बेटे थे और बचपन में अपने परिवार की छोटी सी grocery store के ऊपर एक तंग flat में रहते थे, जहाँ वे बाहर के मुश्किल माहौल से बचने के लिए खूब किताबें और novels पढ़ते थे। आगे चलकर उन्होंने medicine और psychiatry की पढ़ाई की और Stanford University में Professor बने। मरीज़ों को सिर्फ़ बीमारियों या labels के रूप में देखने के बजाय उन्होंने Nietzsche, Kierkegaard, Sartre और Heidegger के विचारों को समझा और existential psychotherapy को एक सच्चे, इंसानी और संवेदनशील इलाज के रूप में पूरी दुनिया में फैलाया।',
    majorWorks: [
      {
        title: 'Existential Psychotherapy',
        yearOrEra: '1980',
        easySummary:
          'Yalom’s landmark textbook organizes therapy around four inescapable realities of being human: death, freedom, existential isolation, and meaninglessness. Written with clinical stories and philosophical clarity, it shows how anxious habits often act as shields against facing life’s biggest truths.',
        easySummaryHi:
          'Yalom की यह मशहूर किताब पूरी therapy को ज़िंदगी की चार बड़ी सच्चाइयों के इर्द-गिर्द समझाती है: death, freedom, existential isolation और meaninglessness। इसमें वे असली clinical कहानियों के ज़रिए दिखाते हैं कि हमारी बहुत सी बेचैनी इन गहरी सच्चाइयों से भागने की वजह से पैदा होती है।',
      },
      {
        title: 'Love’s Executioner and Other Tales of Psychotherapy',
        yearOrEra: '1989',
        easySummary:
          'This bestselling collection presents ten candid stories from Yalom’s therapy room, showing both his clients’ hidden fears and his own imperfect reactions as a healer. It demonstrates that real therapy is an honest two-way encounter, never a distant expert fixing a broken object.',
        easySummaryHi:
          'इस बहुत पसंद की गई किताब में Yalom अपने therapy room की दस सच्ची और ईमानदार कहानियाँ साझा करते हैं, जिनमें मरीज़ों के डर के साथ-साथ एक therapist के रूप में उनकी अपनी उलझनें भी दिखती हैं। यह सिखाती है कि असली therapy ऊपर बैठकर सलाह देना नहीं, बल्कि दो इंसानों की सच्ची मुलाकात है।',
      },
      {
        title: 'When Nietzsche Wept',
        yearOrEra: '1992',
        easySummary:
          'A gripping philosophical novel imagining a fictional therapy alliance between philosopher Friedrich Nietzsche and physician Josef Breuer in 19th-century Vienna. By blending historical biography with drama, Yalom turns Nietzsche’s concepts like eternal recurrence into living emotional breakthroughs.',
        easySummaryHi:
          'यह एक शानदार philosophical novel है जिसमें 19वीं सदी के Vienna में दार्शनिक Friedrich Nietzsche और डॉक्टर Josef Breuer की एक काल्पनिक therapy मुलाकात दिखाई गई है। इसमें इतिहास और कहानी का सुंदर मेल है, जो Nietzsche के कठिन विचारों को ज़िंदगी के असली अनुभवों में बदल देता है।',
      },
      {
        title: 'Staring at the Sun: Overcoming the Terror of Death',
        yearOrEra: '2008',
        easySummary:
          'Taking its title from La Rochefoucauld’s remark that neither the sun nor death can be looked at steadily, this compassionate guide explores how facing mortality actually energizes life. Yalom draws on Epicurus, Seneca, and his own patients to show how confronting death lowers anxiety and deepens love.',
        easySummaryHi:
          'इस किताब का नाम इस पुरानी कहावत से आता है कि सूरज और मौत को देर तक सीधे नहीं देखा जा सकता। Yalom इसमें Epicurus, Seneca और अपने मरीज़ों के अनुभवों के सहारे समझाते हैं कि मौत की सच्चाई से डरकर भागने के बजाय उसे स्वीकार करने से ज़िंदगी ज़्यादा गहरी और शांत हो जाती है।',
      },
    ],
    coreIdeas:
      'Yalom argues that every human being lives inside a silent clash with four “ultimate concerns”: we will die, we are free and responsible for our own lives, we are ultimately alone inside our own experience, and the universe hands us no guaranteed meaning. Instead of hiding behind addictions, denial, or controlling relationships, he urges us to face those truths gently and courageously—because denial costs more energy than truth. In his therapy room, the relationship itself—authentic, present, and focused on the *here-and-now*—does the deepest healing. Philosophy, for Yalom, is never just an exam subject; it is a practical lantern that helps ordinary people grieve, love, and live more fully.',
    coreIdeasHi:
      'Yalom का कहना है कि हर इंसान के अंदर चार “ultimate concerns” को लेकर एक खामोश टकराव चलता रहता है: हम सबको मरना है, हम अपनी ज़िंदगी के खुद ज़िम्मेदार हैं, अपने अंदर के अनुभव में हम आखिरकार अकेले हैं, और दुनिया हमें कोई बना-बनाया मतलब नहीं देती। इन सच्चाइयों से डरकर नशे, बहाने या रिश्तों को control करने में छिपने से बेहतर है कि हम हिम्मत से इनका सामना करें। Yalom की therapy में सबसे बड़ा इलाज कोई formula नहीं, बल्कि *here-and-now* में दो इंसानों का सच्चा और ईमानदार रिश्ता है। उनके लिए philosophy कोई सूखा exam subject नहीं, बल्कि वह दीया है जो आम लोगों को दुख झेलने, प्यार करने और खुलकर जीने में मदद करता है।',
    majorConcepts: [
      {
        term: 'The Four Ultimate Concerns (Existential Givens)',
        plainMeaning:
          'Think of these as four permanent weather conditions of human life: *Death* (life ends), *Freedom* (we have no cosmic script and must choose), *Isolation* (nobody can literally live inside your mind), and *Meaninglessness* (we must build purpose ourselves).',
        deepSignificance:
          'Yalom synthesized a wide European existential tradition—Heidegger on mortality, Sartre on radical responsibility, Buber and Tillich on isolation, and Camus and Frankl on meaning—into a structured clinical framework. Psychological symptoms often arise as defense mechanisms against one or more of these four givens.',
        simpleHi:
          'इन्हें इंसानी ज़िंदगी की चार पक्की सच्चाइयाँ समझिए: *Death* (एक दिन सब खत्म होना है), *Freedom* (कोई बनी-बनाई script नहीं, फैसले खुद लेने होंगे), *Isolation* (आपके अंदर के दर्द या सोच को कोई पूरी तरह जी नहीं सकता), और *Meaninglessness* (मतलब खुद बनाना होगा)। Yalom ने Heidegger, Sartre, Camus और Frankl जैसे thinkers के विचारों को जोड़कर यह साफ clinical ढाँचा बनाया। कई मानसिक परेशानियाँ असल में इन सच्चाइयों से बचने के तरीकों से पैदा होती हैं।',
      },
      {
        term: 'Death Anxiety & Awakening Experience',
        plainMeaning:
          'Sometimes a health scare, a sudden loss, or turning a milestone age shakes someone out of autopilot and makes them notice the birds, mend an old quarrel, or quit a dead-end job. Yalom calls that vivid wake-up call an *awakening experience*.',
        deepSignificance:
          'Drawing on Heidegger’s notion of *Being-toward-death*, Yalom insists that although the physicality of death destroys us, the *idea* of death can save us. Confronting mortality shifts people from the “forgetfulness of being” (distracted trivia) to a “mindfulness of being” (gratitude, honesty, and authentic priorities).',
        simpleHi:
          'कई बार किसी बीमारी, किसी अपने के जाने या उम्र के किसी पड़ाव पर इंसान अचानक autopilot से जाग जाता है और छोटी-छोटी बातों पर लड़ना छोड़कर असल ज़रूरी चीज़ों की कद्र करने लगता है—इसी को Yalom *awakening experience* कहते हैं। वे मानते हैं कि भले ही मौत हमारे शरीर को खत्म कर दे, लेकिन मौत का *ख्याल* हमें बचा सकता है। इससे हम फालतू बातों से निकलकर ज़्यादा सच्चे और जागरूक तरीके से जीने लगते हैं।',
      },
      {
        term: 'Existential Isolation',
        plainMeaning:
          'Even when you are surrounded by loving family or chatting with friends, there remains an unbridgeable gap between two separate minds—we enter life alone and leave it alone. That quiet, unfixable separateness is *existential isolation*, different from just lacking friends.',
        deepSignificance:
          'Yalom carefully distinguishes three kinds of isolation: *interpersonal* (loneliness from few social ties), *intrapersonal* (splitting off parts of oneself), and *existential* (the ontological gulf between self and world). Healthy love doesn’t erase existential isolation by merging into another person; rather, it allows two separate people to stand beside each other warmly.',
        simpleHi:
          'दोस्त न होने वाले अकेलेपन से अलग, एक गहरा अकेलापन वह होता है जब परिवार और दोस्तों के बीच होते हुए भी हम समझते हैं कि कोई दूसरा इंसान पूरी तरह हमारे अंदर नहीं घुस सकता। Yalom तीन तरह के अकेलेपन बताते हैं: *interpersonal* (लोगों की कमी), *intrapersonal* (अपने ही हिस्सों से दूरी) और *existential isolation* (self और दुनिया की जन्मजात दूरी)। सच्चा प्यार दूसरे में गुम हो जाना नहीं, बल्कि दो अलग इंसानों का साथ-साथ खड़ा होना है।',
      },
      {
        term: 'The Here-and-Now Relationship',
        plainMeaning:
          'Instead of spending every session only digging into what happened in kindergarten, Yalom asks: “What is happening right between you and me in this room today?” That honest look at the live interaction becomes a practice ground for better real-world relationships.',
        deepSignificance:
          'Borrowing from relational psychology and Martin Buber’s *I–Thou* encounter, Yalom argued that “it is the relationship that heals.” He famously described therapist and client as *fellow travelers* rather than doctor-above-patient, demystifying therapeutic authority while preserving deep empathy.',
        simpleHi:
          'हर session में सिर्फ़ बचपन की बातों में खोए रहने के बजाय Yalom पूछते हैं कि “आज इस कमरे में हमारे और आपके बीच क्या चल रहा है?”। यह *here-and-now* बातचीत बाहर की दुनिया के रिश्तों के लिए एक सुरक्षित practice ground बन जाती है। Martin Buber की *I–Thou* सोच की तरह वे कहते हैं कि असली इलाज *relationship* से होता है, जहाँ therapist और client एक-दूसरे के *fellow travelers* होते हैं।',
      },
      {
        term: 'Rippling',
        plainMeaning:
          'Drop a stone in a quiet pond and widening circles keep spreading long after the stone sinks out of sight. Yalom uses *rippling* to describe how a kind gesture, a good idea, or a caring word quietly echoes in other people’s lives even after we are gone.',
        deepSignificance:
          'Introduced prominently in *Staring at the Sun*, *rippling* offers a secular, grounded answer to death anxiety without needing literal personal immortality or obsessive fame. It shifts focus away from preserving an ego toward contributing lasting warmth, wisdom, or moral goodness to the shared human web.',
        simpleHi:
          'जैसे शांत पानी में एक पत्थर गिराने पर उसकी लहरें पत्थर के डूबने के बाद भी दूर तक फैलती रहती हैं, वैसे ही हमारे अच्छे काम, समझदारी या प्यार का असर हमारे जाने के बाद भी दूसरों की ज़िंदगी में चलता रहता है—इसी को Yalom *rippling* कहते हैं। यह concept बिना किसी चमत्कारी अमरता के दावे के भी मौत के डर को कम करता है। यह हमें नाम कमाने के बजाय दूसरों के लिए कुछ अच्छा छोड़ जाने की शांति देता है।',
      },
    ],
    contributions:
      'Irvin D. Yalom became one of the most influential psychiatrists of the modern era by uniting three often separated worlds: rigorous academic group psychotherapy, European existential philosophy, and gripping literary storytelling. His classic textbook *Existential Psychotherapy* remains a cornerstone of counselling programs worldwide, and his novels and memoirs have introduced millions of general readers to Nietzsche, Schopenhauer, Spinoza, and Sartre. He helped move therapy away from cold, distant expert neutrality toward warmth, transparency, and shared humanity. Above all, he showed that talking calmly about mortality and uncertainty actually helps people feel more alive.',
    contributionsHi:
      'Irvin D. Yalom आधुनिक समय के सबसे प्रभावशाली psychiatrists में से एक हैं क्योंकि उन्होंने तीन अलग दुनियाओं को जोड़ दिया: गंभीर group psychotherapy, European existential philosophy और दिल छू लेने वाली storytelling। उनकी किताब *Existential Psychotherapy* दुनिया भर में counselling के students की पसंदीदा किताब है, और उनके novels ने लाखों आम पाठकों को Nietzsche, Schopenhauer और Spinoza से मिलवाया। उन्होंने therapy को ठंडी दूरी से निकालकर गर्माहट, ईमानदारी और सच्चे इंसानी साथ की तरफ मोड़ा। सबसे बड़ी बात यह कि उन्होंने दिखाया कि मौत और अनिश्चितता पर शांत मन से बात करने से डर बढ़ता नहीं, बल्कि ज़िंदगी और खूबसूरत लगती है।',
    trivia: [
      'Even in his late eighties and nineties, Yalom kept writing openly about aging and loss—including *A Matter of Death and Life* (2021), written in alternating chapters with his wife of 65 years, Marilyn Yalom, during her terminal illness.',
      'As a boy growing up above his parents’ Washington, D.C. grocery store, young Irvin spent countless hours reading novels in the basement library because the surrounding neighborhood was rough and unsafe.',
      'He is one of the very few living clinicians who turned major philosophers into bestselling novel heroes—writing *When Nietzsche Wept* (1992), *The Schopenhauer Cure* (2005), and *The Spinoza Problem* (2012).',
    ],
    triviaHi: [
      'अपने 80 और 90 के दशक में भी Yalom लिखते रहे—उनकी किताब *A Matter of Death and Life* (2021) उन्होंने अपनी 65 साल की जीवनसाथी Marilyn Yalom के साथ मिलकर उनकी आखिरी बीमारी के दौरान बारी-बारी chapters लिखकर तैयार की।',
      'Washington, D.C. में अपने माता-पिता की grocery store के ऊपर बड़े होते समय बाहर का माहौल ठीक न होने की वजह से छोटे Irvin ज़्यादातर समय किताबों और novels की दुनिया में खोए रहते थे।',
      'वे उन गिने-चुने psychiatrists में से हैं जिन्होंने बड़े philosophers को bestselling novels का hero बना दिया—जैसे *When Nietzsche Wept*, *The Schopenhauer Cure* और *The Spinoza Problem*।',
    ],
    memorableQuote: {
      text: 'Though the physicality of death destroys us, the idea of death saves us.',
      source: 'Staring at the Sun: Overcoming the Terror of Death (2008)',
    },
  },

  // =========================================================================
  // 63. ERICH FROMM
  // =========================================================================
  {
    id: 's2_p63',
    semester: 2,
    name: 'Erich Fromm',
    era: '1900–1980 CE (20th-Century Critical Theory & Humanism)',
    region: 'Frankfurt, Germany / New York & Mexico',
    tradition: 'Western',
    school: 'Humanistic Psychoanalysis & Frankfurt School',
    tagline: 'The thinker who showed that love is not falling into someone by luck—it is a disciplined art requiring care, responsibility, respect, and knowledge.',
    taglineHi: 'वे विचारक जिन्होंने बताया कि प्यार कोई किस्मत से होने वाला हादसा नहीं, बल्कि care, responsibility, respect और knowledge मांगने वाली एक कला है।',
    relatedCourses: [
      { courseId: 'sem2_ge_8', code: 'GE 8', title: 'Philosophy of Love' },
      { courseId: 'sem3_dse_41', code: 'DSE 41', title: 'Meaning of Life' },
      { courseId: 'sem3_ge_10', code: 'GE 10', title: 'Philosophy of Love' },
      { courseId: 'sem4_dse_70', code: 'DSE 70', title: 'Philosophical Counselling' },
    ],
    lifeAndContext:
      'Born into an Orthodox Jewish family in Frankfurt, Germany, Erich Fromm was deeply shaken as a teenager by the senseless nationalism and slaughter of World War I, prompting him to ask how ordinary people could embrace hate. He trained in sociology, philosophy, and psychoanalysis, joining the famous Frankfurt School (*Institute for Social Research*), where he combined Sigmund Freud’s insights into the mind with Karl Marx’s critique of capitalism. When the Nazis came to power in 1933, Fromm fled Germany for the United States, lecturing widely before settling for many years in Mexico, where he helped found the Mexican Psychoanalytic Institute. Across his career, he remained a gentle, fierce humanist who warned that modern consumer culture turns both things and human hearts into market commodities.',
    lifeAndContextHi:
      'Erich Fromm का जन्म Germany के Frankfurt शहर में एक धार्मिक Jewish परिवार में हुआ था। First World War की बर्बादी और नफ़रत देखकर वे अंदर से हिल गए और यह सवाल पूछने लगे कि आम लोग इतनी क्रूरता क्यों अपना लेते हैं। उन्होंने sociology, philosophy और psychoanalysis की पढ़ाई की और मशहूर Frankfurt School से जुड़कर Sigmund Freud और Karl Marx के विचारों का सुंदर मेल किया। 1933 में Nazi शासन आने पर वे America चले गए और बाद में कई साल Mexico में रहे—पूरी ज़िंदगी वे इस चेतावनी के साथ लिखते रहे कि आज का consumer समाज चीज़ों के साथ-साथ इंसानी दिलों को भी बाज़ार की चीज़ बना देता है।',
    majorWorks: [
      {
        title: 'Escape from Freedom (also titled The Fear of Freedom)',
        yearOrEra: '1941',
        easySummary:
          'Written as fascism swept across Europe, this classic asks why modern people who won political freedom often gladly surrender it to dictators or rigid conformity. Fromm explains that freedom brings loneliness, tempting anxious crowds to flee into authoritarianism, destructiveness, or blind “automaton conformity.”',
        easySummaryHi:
          'Europe में fascism बढ़ने के समय लिखी गई यह किताब पूछती है कि आज़ादी पाने के बाद भी लोग कई बार उसे तानाशाहों या भीड़ के हवाले क्यों कर देते हैं। Fromm समझाते हैं कि आज़ादी के साथ अकेलापन भी आता है, जिससे घबराकर लोग authoritarianism या सबकी नकल करने वाली “automaton conformity” में भागने लगते हैं।',
      },
      {
        title: 'Man for Himself: An Inquiry into the Psychology of Ethics',
        yearOrEra: '1947',
        easySummary:
          'Fromm argues that ethics should grow out of understanding healthy human flourishing rather than blind obedience to external rulers. He contrasts the *productive orientation* (creative growth and genuine connection) with the *marketing orientation*, where people treat themselves like products waiting to be sold.',
        easySummaryHi:
          'इसमें Fromm कहते हैं कि ethics बाहर के डरों या अंधी आज्ञा से नहीं, बल्कि इंसान की सेहत और खुशी की समझ से निकलनी चाहिए। वे *productive orientation* (रचनात्मक बढ़त और सच्चे जुड़ाव) की तुलना *marketing orientation* से करते हैं, जहाँ इंसान खुद को बाज़ार में बिकने वाले product की तरह देखने लगता है।',
      },
      {
        title: 'The Art of Loving',
        yearOrEra: '1956',
        easySummary:
          'Perhaps the most widely read philosophy book on love of the 20th century, it flips the pop-song myth of “falling in love” upside down. Love is not just finding the right attractive partner; it is an active skill grounded in care, responsibility, respect, and knowledge, built over patience and discipline.',
        easySummaryHi:
          'प्यार पर 20वीं सदी की सबसे मशहूर इस किताब में Fromm इस फिल्मी सोच को तोड़ते हैं कि प्यार बस अचानक किसी से “हो जाता” है। वे सिखाते हैं कि प्यार कोई किस्मत का खेल नहीं, बल्कि एक सक्रिय कला है जिसके चार स्तंभ हैं: *care*, *responsibility*, *respect* और *knowledge*।',
      },
      {
        title: 'To Have or to Be?',
        yearOrEra: '1976',
        easySummary:
          'In his late masterpiece, Fromm distinguishes two fundamental ways of living: *having* (measuring life by what you own, consume, and control) versus *being* (experiencing life through curiosity, sharing, and presence). He warns that endless accumulation starves the soul and endangers the planet.',
        easySummaryHi:
          'अपनी आखिरी बड़ी किताब में Fromm जीने के दो तरीके बताते हैं: *having mode* (सब कुछ इकट्ठा करने, खरीदने और कब्ज़ा करने की चाहत) और *being mode* (ज़्यादा से ज़्यादा सीखने, बाँटने और पल को जीने का तरीका)। वे चेताते हैं कि लगातार जमा करने की भूख इंसान के मन और धरती दोनों को खोखला कर देती है।',
      },
    ],
    coreIdeas:
      'Fromm blends psychology and social philosophy to ask why so many people feel lonely even in crowded, wealthy cities. Because humans are self-aware beings separated from nature’s automatic instincts, we crave deep union with others—yet when we lack confidence, we settle for fake substitutes like shopping, blind obedience, or possessive romance. Real freedom is not just being “left alone” (*freedom from*), but having the courage and inner strength to love, create, and think independently (*freedom to*). Whether analyzing a dictator’s rally or a couple’s argument, Fromm asks one simple, penetrating question: are we living in the mode of *having*, or in the mode of *being*?',
    coreIdeasHi:
      'Fromm psychology और समाज के दर्शन को जोड़कर यह पूछते हैं कि भीड़ भरे अमीर शहरों में भी इतने लोग अकेलापन क्यों महसूस करते हैं। चूँकि इंसान खुद के बारे में सोचने वाला जीव है, इसलिए वह दूसरों से गहरा जुड़ाव चाहता है—लेकिन आत्मविश्वास कम होने पर वह shopping, अंधी नकल या कब्ज़े वाले प्यार जैसे नकली रास्तों पर चला जाता है। असली आज़ादी सिर्फ़ बंधनों से छूटना (*freedom from*) नहीं, बल्कि प्यार करने, नया बनाने और खुद सोचने की हिम्मत (*freedom to*) है। चाहे राजनीति की भीड़ हो या दो लोगों का रिश्ता, Fromm एक ही सीधा सवाल पूछते हैं: क्या हम *having* की तरह जी रहे हैं, या *being* की तरह?',
    majorConcepts: [
      {
        term: 'The Art of Loving (Care, Responsibility, Respect, Knowledge)',
        plainMeaning:
          'People spend years studying guitar or cooking, yet assume love needs zero practice—just finding the “right person.” Fromm insists genuine love is an active art built on *care* (wanting the other to grow), *responsibility* (responding to needs), *respect* (letting them be themselves), and *knowledge* (seeing who they truly are).',
        deepSignificance:
          'Critiquing capitalist romance that treats partners as exchangeable commodities, Fromm defines mature love as union under the condition of preserving one’s own integrity. He distinguishes mature love (“I need you because I love you”) from immature *symbiotic* love (“I love you because I need you”), elevating love from emotion to ethical practice.',
        simpleHi:
          'लोग guitar या खाना बनाना सीखने में सालों लगा देते हैं, पर सोचते हैं कि प्यार सीखने की चीज़ नहीं है। Fromm कहते हैं कि सच्चा प्यार एक कला है जिसके चार अंग हैं: *care* (दूसरे की भलाई की चाह), *responsibility* (उनकी ज़रूरत को समझना), *respect* (उन्हें अपने जैसा रहने देना) और *knowledge* (उन्हें सच में जानना)। वे कहते हैं कि कच्चा प्यार कहता है “मुझे तुम्हारी ज़रूरत है इसलिए प्यार है,” जबकि सच्चा प्यार कहता है “मुझे तुमसे प्यार है इसलिए तुम्हारी ज़रूरत है।”',
      },
      {
        term: 'Freedom From vs. Freedom To',
        plainMeaning:
          'Breaking out of a strict boarding school gives you *freedom from* rules—no bell tells you when to sleep. *Freedom to* is what you build next: using your open time to write, care for friends, and live meaningfully rather than freezing in panic.',
        deepSignificance:
          'In *Escape from Freedom*, Fromm calls these *negative freedom* and *positive freedom*. Historically, modern capitalism and individualism dissolved medieval feudal bonds (granting *freedom from*) without giving citizens secure solidarity or purpose, creating anxious alienation that fuels fascist movements.',
        simpleHi:
          'किसी सख्त hostel के नियमों से आज़ाद हो जाना *freedom from* (negative freedom) है। लेकिन उस आज़ादी के बाद अपने समय से कुछ अच्छा और अर्थपूर्ण बनाना *freedom to* (positive freedom) है। Fromm कहते हैं कि आधुनिक दुनिया ने पुराने बंधन तो तोड़ दिए पर लोगों को सहारा और मकसद नहीं दिया—इसी घबराहट ने कई बार fascism और तानाशाही को रास्ता दिया।',
      },
      {
        term: 'Having Mode vs. Being Mode',
        plainMeaning:
          'In the *having mode*, a student memorizes lecture notes like trophies just to pass and “own” a degree; a partner clings to someone like a prized possession. In the *being mode*, the student engages alive with ideas, and the partner enjoys real, open connection without gripping tightly.',
        deepSignificance:
          'Expanding Karl Marx’s theory of *alienation* into everyday existential psychology, Fromm argues that industrial society trains our identity around property: “I am what I have and what I consume.” The *being mode*, inspired by Aristotle, Meister Eckhart, Spinoza, and Zen Buddhism, anchors identity in active aliveness, sharing, and inner freedom.',
        simpleHi:
          '*Having mode* में एक student notes को रटकर सिर्फ़ degree “हासिल” करना चाहता है और एक प्रेमी अपने साथी पर कब्ज़ा जमाकर रखता है। *Being mode* में वही student विचार को दिल से समझता है और रिश्ता खुला, आज़ाद और ज़िंदा होता है। Fromm कहते हैं कि आज का बाज़ार हमें यही सिखाता है कि “मैं वही हूँ जो मेरे पास है,” जबकि असली खुशी *being*—यानी जीने, बाँटने और सीखने—में है।',
      },
      {
        term: 'Marketing Orientation',
        plainMeaning:
          'Imagine treating your personality like a resume or shopping-app listing—polishing whatever traits sell best right now, and feeling worthless if nobody “buys” you. That anxious habit of turning yourself into a commodity is what Fromm calls the *marketing orientation*.',
        deepSignificance:
          'This character type extends Marx’s commodity fetishism inside the human psyche: self-worth shifts from *use value* (real kindness, curiosity, skill) to *exchange value* (popularity, prestige, marketability). Because market trends constantly shift, identity built on the marketing orientation stays chronically shallow and insecure.',
        simpleHi:
          'जब इंसान अपनी personality को एक resume या online product की तरह सजाने लगे—जो भी आज “बिकता” है वही बनकर—और लोग पसंद न करें तो खुद को बेकार समझने लगे, इसे Fromm *marketing orientation* कहते हैं। इसमें हमारे अंदर की असली खूबी (*use value*) से ज़्यादा इस बात की फ़िक्र रहती है कि बाज़ार में हमारी कीमत (*exchange value*) क्या है। इसीलिए यह सोच इंसान को अंदर से खाली और असुरक्षित बना देती है।',
      },
      {
        term: 'Biophilia vs. Necrophilia (Social Character)',
        plainMeaning:
          'Some people feel alive around growth, plants, laughter, learning, and open-ended conversation (*biophilia*—love of life). Others feel safe only around rigid rules, dead control, machines, or tearing things down (*necrophilia*—attraction to the lifeless and mechanical).',
        deepSignificance:
          'Fromm repurposed these terms ethically beyond narrow clinical meanings to diagnose healthy versus destructive societies. *Biophilia* flourishes when social conditions foster freedom, equality, and creative work, whereas chronic powerlessness and mechanical alienation tilt societies toward *necrophilous* aggression and war.',
        simpleHi:
          'जो लोग हरियाली, सीखने, हँसी और बढ़ने वाली चीज़ों से प्यार करते हैं, उनमें *biophilia* (ज़िंदगी से प्यार) होती है। इसके उलट जो लोग सिर्फ़ सख्त नियम, बेजान नियंत्रण, machines या तोड़-फोड़ में ही मज़ा ढूँढें, उनमें *necrophilia* (बेजान चीज़ों की तरफ खिंचाव) झलकता है। Fromm के मुताबिक़ जब समाज में आज़ादी और रचनात्मक काम हो तो *biophilia* बढ़ती है, वरना नफ़रत और युद्ध जैसी सोच हावी हो जाती है।',
      },
    ],
    contributions:
      'Erich Fromm built one of the most humane bridges ever constructed between psychoanalysis, Marxist social criticism, philosophy of love, and Eastern contemplative wisdom. Together with thinkers like Karen Horney and Harry Stack Sullivan, he moved psychotherapy beyond purely biological drives toward culture, ethics, and belonging. His landmark book *The Art of Loving* has sold millions of copies in dozens of languages, shaping both university courses on the philosophy of love and everyday counselling practice. In an age of dating apps, social-media branding, and endless consumerism, his warning about the *marketing orientation* and *having mode* reads as fresh as if it were written this morning.',
    contributionsHi:
      'Erich Fromm ने psychoanalysis, Marxist समाज-आलोचना, philosophy of love और Eastern ध्यान परंपराओं के बीच एक बेहद संवेदनशील पुल बनाया। उन्होंने psychotherapy को सिर्फ़ जैविक ज़रूरतों से आगे बढ़ाकर संस्कृति, ethics और इंसानी जुड़ाव से जोड़ा। उनकी किताब *The Art of Loving* दर्जनों भाषाओं में करोड़ों बार पढ़ी जा चुकी है और आज भी love व counselling के courses में पढ़ाई जाती है। Dating apps, social media branding और shopping के इस दौर में उनका *marketing orientation* और *having mode* वाला विचार आज और भी ज़्यादा सटीक लगता है।',
    trivia: [
      'In 1957, Fromm hosted a famous workshop in Cuernavaca, Mexico bringing together psychoanalysts and the Japanese Zen scholar D. T. Suzuki—resulting in their classic co-authored book *Zen Buddhism and Psychoanalysis* (1960).',
      'Fromm was an outspoken peace activist who co-founded SANE (the Committee for a Sane Nuclear Policy) in the United States to campaign against nuclear weapons during the Cold War.',
      'Even though Fromm trained inside the Frankfurt School alongside Theodor Adorno and Herbert Marcuse, he famously broke with them in the late 1930s over his more optimistic belief in human empathy, loving practice, and revisions of Freud.',
    ],
    triviaHi: [
      '1957 में Fromm ने Mexico के Cuernavaca शहर में एक मशहूर workshop रखी जिसमें psychoanalysts और जापानी Zen विद्वान D. T. Suzuki साथ आए—इसी से उनकी साझा किताब *Zen Buddhism and Psychoanalysis* (1960) बनी।',
      'Fromm शांति के लिए लगातार काम करने वाले activist थे और Cold War के समय उन्होंने America में nuclear weapons के खिलाफ SANE नाम के संगठन की शुरुआत में बड़ा योगदान दिया।',
      'हालाँकि वे Frankfurt School में Theodor Adorno और Herbert Marcuse के साथ काम करते थे, लेकिन 1930 के दशक के आखिर में इंसान की अच्छाई और Freud के सिद्धांतों में बदलाव को लेकर उनके रास्ते अलग हो गए।',
    ],
    memorableQuote: {
      text: 'Love is not primarily a relationship to a specific person; it is an attitude, an orientation of character.',
      source: 'The Art of Loving (1956)',
    },
  },

  // =========================================================================
  // 64. D. T. SUZUKI
  // =========================================================================
  {
    id: 's2_p64',
    semester: 2,
    name: 'D. T. Suzuki',
    era: '1870–1966 CE (Modern Japanese Zen & Comparative Philosophy)',
    region: 'Kanazawa & Kyoto, Japan / United States',
    tradition: 'Asian & Comparative',
    school: 'Rinzai Zen Buddhism (Comparative Philosophy)',
    tagline: 'The scholar who introduced Zen to the Western world—showing that enlightenment is not thinking harder, but seeing everyday life fresh.',
    taglineHi: 'वे विद्वान जिन्होंने Zen को पूरी दुनिया तक पहुँचाया—और बताया कि enlightenment का मतलब ज़्यादा सोचना नहीं, बल्कि रोज़ की ज़िंदगी को ताज़ी नज़र से देखना है।',
    relatedCourses: [
      { courseId: 'sem2_ge_5', code: 'GE 5', title: 'Introduction to Asian Philosophies: Chinese, Japanese and Korean' },
      { courseId: 'sem4_dse_70', code: 'DSE 70', title: 'Philosophical Counselling' },
    ],
    lifeAndContext:
      'Born Daisetz Teitarō Suzuki in Kanazawa, Japan, he came from a former samurai family and faced hardship early after losing his father as a child. As a young man, he traveled to Kamakura to practice Rinzai Zen under Master Shaku Sōen, who gave him the Dharma name *Daisetz* (“Great Simplicity”) after his intense awakening experience. Soon afterward, Suzuki moved to Illinois in 1897 to work for over a decade with publisher Paul Carus, translating Sanskrit, Chinese, and Japanese classics into fluent English. Returning to Japan to teach at Ōtani University in Kyoto—and later lecturing in his eighties at Columbia University in New York—Suzuki became the single most influential bridge carrying Zen Buddhism across East and West.',
    lifeAndContextHi:
      'Daisetz Teitarō Suzuki का जन्म Japan के Kanazawa शहर में एक पुराने samurai परिवार में हुआ, जहाँ बचपन में ही पिता को खो देने से जीवन कठिन रहा। जवानी में वे Kamakura गए और Zen गुरु Shaku Sōen के मार्गदर्शन में Rinzai Zen की साधना की—गहरे अनुभव के बाद गुरु ने उन्हें *Daisetz* (“महान सरलता”) नाम दिया। 1897 में वे America जाकर दस साल से ज़्यादा समय तक Paul Carus के साथ Sanskrit, Chinese और Japanese ग्रंथों का English अनुवाद करते रहे। बाद में Kyoto की Ōtani University में पढ़ाते हुए और 80 की उम्र में New York की Columbia University में lectures देकर वे East और West के बीच Zen के सबसे बड़े पुल बन गए।',
    majorWorks: [
      {
        title: 'Essays in Zen Buddhism (First, Second, and Third Series)',
        yearOrEra: '1927, 1933, 1934',
        easySummary:
          'These three sweeping volumes introduce English-speaking readers to Zen’s Indian Mahāyāna roots, its earthy Chinese masters, *kōan* puzzles, and the direct breakthrough of *satori*. Full of lively dialogue stories, they present Zen as a lived awakening rather than dry book theory.',
        easySummaryHi:
          'तीन भागों में आई इन मशहूर किताबों ने English पढ़ने वाले लोगों को Zen की भारतीय Mahāyāna जड़ों, Chinese गुरुओं, *kōan* पहेलियों और *satori* के सीधे अनुभव से परिचित कराया। दिलचस्प कहानियों से भरी यह किताब Zen को कोरी किताबों के ज्ञान के बजाय ज़िंदगी के सीधे अनुभव के रूप में दिखाती है।',
      },
      {
        title: 'An Introduction to Zen Buddhism',
        yearOrEra: '1934',
        easySummary:
          'Written as a concise, accessible guide (later graced with a famous foreword by psychologist Carl Jung), this book explains why Zen laughs at rigid logic and urges immediate perception. It covers *satori*, *kōan* training, and how meditation transforms daily chores like washing a bowl.',
        easySummaryHi:
          'यह छोटी और आसान किताब (जिसकी भूमिका मशहूर psychologist Carl Jung ने लिखी) बताती है कि Zen क्यों कड़े तर्क के बजाय सीधे अनुभव पर ज़ोर देता है। इसमें *satori*, *kōan* की साधना और यह समझाया गया है कि ध्यान कटोरा धोने जैसे साधारण कामों को भी कैसे बदल देता है।',
      },
      {
        title: 'Zen and Japanese Culture',
        yearOrEra: '1959 (expanded from 1938)',
        easySummary:
          'Suzuki traces how Zen spirit shaped Japanese arts beyond monastery walls—from swordsmanship and archery to haiku poetry, ink painting, and the quiet tea ceremony (*chanoyu*). He shows that beauty arises naturally when the ego gets out of the way.',
        easySummaryHi:
          'इसमें Suzuki दिखाते हैं कि Zen मठों से निकलकर Japan की कलाओं में कैसे रच-बस गया—चाहे तलवारबाज़ी हो, तीरंदाज़ी, haiku कविताएँ, ink painting या शांत tea ceremony (*chanoyu*)। वे बताते हैं कि जब अहंकार रास्ते से हट जाता है, तो असली सुंदरता खुद-ब-खुद निखर आती है।',
      },
      {
        title: 'Zen Buddhism and Psychoanalysis (with Erich Fromm & Richard De Martino)',
        yearOrEra: '1960',
        easySummary:
          'Born out of the historic 1957 Cuernavaca conference, this dialogue compares Western psychotherapy’s goal of healing the unconscious with Zen’s deeper aim of awakening from the illusion of a separate, anxious ego. It remains a foundational text for philosophical counselling and contemplative psychology.',
        easySummaryHi:
          '1957 की मशहूर Cuernavaca workshop से बनी यह किताब Western psychotherapy और Zen के लक्ष्य की तुलना करती है—एक मन की उलझनों को ठीक करता है, तो दूसरा अलग-थलग और डरे हुए अहंकार से ही जगा देता है। यह आज भी philosophical counselling के लिए एक बुनियादी किताब है।',
      },
    ],
    coreIdeas:
      'Suzuki insists that the core of Zen cannot be trapped inside a dictionary, a sermon, or a mathematical formula—it is like tasting cool water directly instead of reading a book about H₂O. Most human anxiety comes from our busy thinking mind constantly splitting reality into “me versus the world,” “good versus bad,” or “past versus future.” Through meditation, *kōans*, and relaxed attentiveness, Zen drops that mental chatter and opens *satori*—a fresh, non-dual glimpse where chopping wood and carrying water feel completely whole. In comparative philosophy and counselling, Suzuki shows that freedom begins right here, when we stop fighting reality with endless labels.',
    coreIdeasHi:
      'Suzuki कहते हैं कि Zen का सार किसी dictionary, भाषण या formula में बंद नहीं किया जा सकता—यह H₂O पर किताब पढ़ने जैसा नहीं, बल्कि खुद ठंडा पानी पीकर स्वाद जानने जैसा है। हमारी ज़्यादातर बेचैनी तब होती है जब हमारा तेज़ दिमाग दुनिया को लगातार “मैं और दूसरे,” “अच्छा और बुरा” जैसे टुकड़ों में बाँटता रहता है। ध्यान, *kōans* और शांत सजगता से Zen इस दिमागी शोर को रोककर *satori* का दरवाज़ा खोलता है—एक ऐसा अनुभव जहाँ लकड़ी काटना और पानी लाना जैसे आम काम भी पूरे और शांत लगते हैं। Comparative philosophy और counselling में वे सिखाते हैं कि आज़ादी यहीं शुरू होती है, जब हम सच्चाई पर labels चिपकाना बंद कर दें।',
    majorConcepts: [
      {
        term: 'Satori (Awakening)',
        plainMeaning:
          'Imagine spending years squinting at a blurry map until one morning you suddenly open your eyes and see the actual mountains right in front of you. *Satori* is that flash of direct, intuitive seeing—seeing reality as it truly is without mental clutter.',
        deepSignificance:
          'Suzuki characterizes *satori* as the hallmark of Zen, marking a radical shift from dualistic, analytical intellect (*vijñāna*) to non-dual wisdom (*prajñā*). Crucially, it is not a spooky trance or escape from the world; rather, it returns the person to ordinary life with transformed clarity and inner freedom.',
        simpleHi:
          'मान लीजिए आप सालों तक एक धुंधला नक्शा देखकर परेशान हों और एक सुबह अचानक सामने असली पहाड़ साफ दिखाई दे जाएँ—यही *satori* है। Suzuki के मुताबिक़ यह सामान्य तर्क वाली बुद्धि (*vijñāna*) से गहरी समझ (*prajñā*) की तरफ एक अचानक छलांग है। इसमें कोई चमत्कारी बेहोशी नहीं होती, बल्कि इंसान इसी आम ज़िंदगी को बिल्कुल नई साफ नज़र से देखने लगता है।',
      },
      {
        term: 'Kōan (Paradoxical Practice Question)',
        plainMeaning:
          '“What is the sound of one hand clapping?”—a question designed specifically to jam your logic engine! A *kōan* is not a riddle with a clever trivia answer; it is a workout that pushes the thinking mind until it finally lets go.',
        deepSignificance:
          'In Rinzai Zen training, *kōans* shatter the mind’s addiction to conceptual dualism and verbal grasping (*upāya*, skillful means). Suzuki explains that by exhausting ordinary reasoning, the student breaks through to direct experiential truth rather than second-hand philosophy.',
        simpleHi:
          '“एक हाथ की ताली की आवाज़ कैसी होती है?”—यह कोई आम पहेली नहीं, बल्कि दिमाग की रटी-रटाई सोच को रोकने का तरीका है। *Kōan* का मकसद कोई चालाक जवाब ढूँढना नहीं, बल्कि सोचने की ज़िद को थकाकर सीधे अनुभव तक पहुँचना है। Rinzai Zen में इसे *upāya* (समझाने की कुशल तरकीब) की तरह इस्तेमाल किया जाता है।',
      },
      {
        term: 'Prajñā vs. Vijñāna (Intuitive Wisdom vs. Discriminating Mind)',
        plainMeaning:
          '*Vijñāna* is like using a knife to slice a cake into pieces so you can label and measure each slice. *Prajñā* is tasting the whole cake directly before you ever start slicing it into categories.',
        deepSignificance:
          'Drawing on Mahāyāna Buddhist epistemology (especially the *Laṅkāvatāra* and *Prajñāpāramitā* Sūtras), Suzuki contrasts analytical, dualistic cognition (*vijñāna*) with immediate, unifying intuition (*prajñā*). Western science excels at *vijñāna*, while Zen cultivates *prajñā* to heal existential fragmentation.',
        simpleHi:
          '*Vijñāna* चाकू से केक काटकर हर टुकड़े का नाप और नाम रखने जैसा है, जबकि *prajñā* काटे बिना सीधे पूरे केक का स्वाद चखने जैसी सीधी समझ है। Mahāyāna बौद्ध दर्शन के आधार पर Suzuki कहते हैं कि विज्ञान और तर्क *vijñāna* में माहिर हैं, पर जीवन को जोड़कर देखने वाली शांति *prajñā* से आती है।',
      },
      {
        term: 'Non-Dualism & Everyday Mind (*Heijōshin*)',
        plainMeaning:
          'You don’t need to move to a snowy cave to live deeply—eating when hungry and sleeping when tired with full attention is already spiritual practice. Ordinary life, lived without ego-drama, *is* the whole point.',
        deepSignificance:
          'Rooted in Nāgārjuna’s *Śūnyatā* and Huayan *interpenetration* (*jijimuge*), Suzuki argues that *saṃsāra* (everyday life) and *nirvāṇa* (liberation) are not two separate places. Later scholars have praised this vivid synthesis while also debating whether Suzuki sometimes smoothed over historical diversity within Zen traditions.',
        simpleHi:
          'गहरी शांति के लिए किसी बर्फीली गुफा में जाना ज़रूरी नहीं—भूख लगे तो खाना और नींद आए तो पूरे होश से सोना ही *everyday mind* है। Nāgārjuna की *Śūnyatā* सोच से जुड़कर Suzuki दिखाते हैं कि आम दुनिया (*saṃsāra*) और मुक्ति (*nirvāṇa*) दो अलग जगहें नहीं हैं। यह सोच आज के ध्यान और philosophical counselling में बहुत काम आती है।',
      },
      {
        term: 'Mushin (No-Mind)',
        plainMeaning:
          'Think of a great musician or cricketer playing “in the zone”: the moment they stop overthinking every finger or wrist angle, the action flows effortlessly. That relaxed, ego-free alertness is *mushin*.',
        deepSignificance:
          'Central to Suzuki’s account of Zen aesthetics and martial arts in *Zen and Japanese Culture*, *mushin* does not mean being blank or unconscious. It is unobstructed responsiveness—acting spontaneously without self-conscious hesitation or attachment to results.',
        simpleHi:
          'जैसे कोई शानदार संगीतकार या खिलाड़ी “in the zone” में खेलते समय हर कदम के बारे में ज़्यादा नहीं सोचता और उसका काम अपने आप खूबसूरती से होता जाता है—यही *mushin* (*no-mind*) है। इसका मतलब दिमाग का खाली या बेहोश हो जाना नहीं, बल्कि बिना डर और अहंकार के पूरी तरह सजग होकर काम करना है।',
      },
    ],
    contributions:
      'D. T. Suzuki almost single-handedly introduced Zen Buddhism to Europe and North America, sparking major waves across 20th-century philosophy, psychology, art, and literature. His lectures and writings deeply influenced Erich Fromm, Carl Jung, composer John Cage, Beat Generation writers like Jack Kerouac and Allen Ginsberg, and Christian contemplative Thomas Merton. Although contemporary scholars rightly point out that Suzuki sometimes idealized Zen as a timeless, ahistorical essence—downplaying monastic rituals and wartime history—his lucid prose remains unmatched as a gateway into East Asian thought. He proved that Eastern and Western philosophies can talk as equal, enriching partners.',
    contributionsHi:
      'D. T. Suzuki ने लगभग अकेले ही Zen Buddhism को Europe और America के सामने रखा और 20वीं सदी की philosophy, psychology, कला और साहित्य पर गहरा असर छोड़ा। उनके विचारों से Erich Fromm, Carl Jung, संगीतकार John Cage, Beat लेखकों और Thomas Merton जैसे लोगों ने बहुत कुछ सीखा। हालाँकि आज के विद्वान सही याद दिलाते हैं कि Suzuki ने कई बार Zen को थोड़ा ज़्यादा आदर्श रूप में दिखाया और उसकी ऐतिहासिक जटिलताओं को हल्का रखा, फिर भी उनकी सीधी और सुंदर भाषा East Asian दर्शन को समझने का सबसे अच्छा दरवाज़ा बनी हुई है।',
    trivia: [
      'When Suzuki lectured on Zen at Columbia University in the 1950s, his small classroom regularly drew famous artists, psychologists, and composers—including avant-garde musician John Cage, who credited Suzuki with reshaping modern music.',
      'He began his English career translating the *Daodejing* and Buddhist texts with publisher Paul Carus in LaSalle, Illinois—where he even worked part-time in a kitchen and bookstore while learning publishing.',
      'At age 90, Suzuki stayed astonishingly lively and productive, still writing, giving interviews, and gently teasing Western reporters who tried to pin Zen down into neat one-sentence definitions.',
    ],
    triviaHi: [
      '1950 के दशक में जब Suzuki New York की Columbia University में lectures देते थे, तो उनके कमरे में बड़े कलाकार और संगीतकार आते थे—जिनमें मशहूर composer John Cage भी थे।',
      '1897 में America पहुँचकर उन्होंने Illinois में Paul Carus के साथ *Daodejing* और बौद्ध ग्रंथों का अनुवाद शुरू किया और शुरुआत में वहाँ सादा जीवन जीते हुए बहुत मेहनत की।',
      '90 साल की उम्र में भी वे बेहद चुस्त और सक्रिय थे, लगातार लिखते थे और उन reporters से प्यार से मज़ाक करते थे जो Zen को एक लाइन में बंद करने की कोशिश करते थे।',
    ],
    memorableQuote: {
      text: 'The essence of Zen Buddhism consists in acquiring a new viewpoint on life and things generally.',
      source: 'An Introduction to Zen Buddhism (1934)',
    },
  },

  // =========================================================================
  // 65. JAMES RACHELS
  // =========================================================================
  {
    id: 's2_p65',
    semester: 2,
    name: 'James Rachels',
    era: '1941–2003 CE (Contemporary Applied Ethics & Moral Philosophy)',
    region: 'Georgia & Alabama, United States',
    tradition: 'Western',
    school: 'Analytic Applied Ethics & Moral Consequentialism',
    tagline: 'The crystal-clear ethicist who proved that philosophy can tackle the hardest real-world choices—from euthanasia to animal rights—with calm, honest reason.',
    taglineHi: 'वे साफ और सटीक ethicist जिन्होंने दिखाया कि शांत तर्क से euthanasia और animal rights जैसे सबसे कठिन असली सवालों को भी समझा जा सकता है।',
    relatedCourses: [
      { courseId: 'sem2_ge_4', code: 'GE 4', title: 'Ethics in Practice' },
      { courseId: 'sem3_dse_45', code: 'DSE 45', title: 'Ethics in Public Life' },
      { courseId: 'sem4_dse_69', code: 'DSE 69', title: 'Ethics in Governance' },
    ],
    lifeAndContext:
      'Born in Columbus, Georgia, James Rachels grew up in the American South and earned his Ph.D. in philosophy from the University of North Carolina at Chapel Hill in 1967. Teaching at New York University, the University of Miami, and for over two decades at the University of Alabama at Birmingham, he stood out for refusing to leave ethics locked inside dusty journals. Writing in plain, sparkling English free of intimidating jargon, he turned his sharp analytical arguments toward urgent public issues: end-of-life medical care, privacy, vegetarianism, racism, and human dignity after Darwin. Even after facing cancer in his final years, he continued teaching, debating, and revising his classic ethics textbook.',
    lifeAndContextHi:
      'James Rachels का जन्म America के Georgia राज्य के Columbus शहर में हुआ था और उन्होंने 1967 में University of North Carolina से Ph.D. की। उन्होंने New York University, University of Miami और लंबे समय तक University of Alabama at Birmingham में पढ़ाया, जहाँ वे इस बात के लिए मशहूर हुए कि ethics को बंद कमरों से निकालकर असली समाज के बीच लाना चाहिए। कठिन शब्दों से बचते हुए आसान और साफ भाषा में उन्होंने euthanasia, privacy, जानवरों के अधिकार और Darwin के बाद इंसानी गरिमा जैसे बड़े मुद्दों पर लिखा।',
    majorWorks: [
      {
        title: '“Active and Passive Euthanasia” (New England Journal of Medicine)',
        yearOrEra: '1975',
        easySummary:
          'This short, famous essay challenged the official medical rule that letting a dying patient die (*passive euthanasia*) is always morally better than painlessly ending their suffering (*active euthanasia*). Using the striking *Smith and Jones* bathtub thought experiment, Rachels showed that killing is not automatically worse than letting die.',
        easySummaryHi:
          'इस छोटे और मशहूर लेख में Rachels ने उस पुराने नियम को चुनौती दी कि मरीज़ को धीरे-धीरे मरने देना (*passive euthanasia*) हमेशा दर्द खत्म करने (*active euthanasia*) से बेहतर है। *Smith and Jones* की bathtub वाली कहानी से उन्होंने दिखाया कि मारना और मरने देना हमेशा अलग नैतिक श्रेणी के नहीं होते।',
      },
      {
        title: 'The Elements of Moral Philosophy',
        yearOrEra: '1986',
        easySummary:
          'One of the clearest, best-loved ethics textbooks ever written, introducing cultural relativism, subjectivism, divine command theory, utilitarianism, Kantianism, social contract, and virtue ethics. Every chapter weighs theories fairly through vivid real-life cases—without preaching or hiding weaknesses.',
        easySummaryHi:
          'यह ethics की दुनिया की सबसे साफ और पसंदीदा textbooks में से एक है, जिसमें cultural relativism, utilitarianism, Kantianism, social contract और virtue ethics को आसान कहानियों के ज़रिए समझाया गया है। हर chapter बिना किसी भाषण के हर सिद्धांत की ताकत और कमज़ोरी दोनों दिखाता है।',
      },
      {
        title: 'The End of Life: Euthanasia and Morality',
        yearOrEra: '1986',
        easySummary:
          'Expanding his landmark 1975 paper into a full book, Rachels distinguishes *biological life* (simply staying alive physically) from *biographical life* (having experiences, memories, and meaningful stories). He argues that compassionate morality values the quality and dignity of life, not just the length of a heartbeat.',
        easySummaryHi:
          'अपने 1975 के लेख को आगे बढ़ाते हुए इस किताब में Rachels *biological life* (सिर्फ़ साँस चलते रहना) और *biographical life* (यादों, अनुभवों और मायने वाली ज़िंदगी) में फर्क करते हैं। उनका तर्क है कि सच्ची दया सिर्फ़ दिल की धड़कन गिनने में नहीं, बल्कि जीवन की गरिमा को समझने में है।',
      },
      {
        title: 'Created from Animals: The Moral Implications of Darwinism',
        yearOrEra: '1990',
        easySummary:
          'Rachels examines what Charles Darwin’s theory of evolution means for the traditional claim that humans sit on a completely separate moral pedestal above animals. He proposes *moral individualism*: how we ought to treat any being depends on its actual capacities—like feeling pain—rather than merely its species.',
        easySummaryHi:
          'इस किताब में Rachels पूछते हैं कि Charles Darwin के evolution सिद्धांत के बाद क्या इंसान खुद को जानवरों से पूरी तरह अलग और ऊँचा मान सकता है। वे *moral individualism* का सिद्धांत देते हैं: किसी भी जीव से कैसा बर्ताव हो, यह उसकी जाति (species) से नहीं, बल्कि उसकी असली क्षमताओं—जैसे दर्द महसूस करने—पर निर्भर होना चाहिए।',
      },
    ],
    coreIdeas:
      'Rachels begins his ethics with a refreshingly honest definition: the *minimum conception of morality* is simply guiding your conduct by **reason**—doing what has the best reasons behind it—while giving **equal weight** to the interests of everyone affected (*impartiality*). When customs clash, feelings run hot, or laws feel outdated, Rachels strips away confusion with sharp analogies like *Smith and Jones* so we can test whether a moral rule actually makes sense. He insists that morality cannot simply be “whatever my culture approves,” because otherwise reformers who fought slavery or injustice would always be wrong! Clear reasoning, open eyes, and genuine fairness form the heart of his ethical toolkit.',
    coreIdeasHi:
      'Rachels ethics की एक बहुत ही सीधी परिभाषा देते हैं: *minimum conception of morality* का मतलब है अपने कामों को **तर्क** (*reason*) से तय करना और इससे प्रभावित होने वाले हर व्यक्ति के हितों को **बराबर महत्व** (*impartiality*) देना। जब रीति-रिवाज़ टकराएँ या भावनाएँ तेज़ हों, तो वे *Smith and Jones* जैसी आसान कहानियों से परखते हैं कि कोई नियम सच में सही है या बस आदत है। वे कहते हैं कि नैतिकता सिर्फ़ “हमारे समाज की पसंद” नहीं हो सकती, वरना गुलामी के खिलाफ लड़ने वाले समाज-सुधारक हमेशा गलत कहलाएँगे।',
    majorConcepts: [
      {
        term: 'The Minimum Conception of Morality (Reason & Impartiality)',
        plainMeaning:
          'Before arguing over big theories like Kant or Mill, Rachels says morality needs at least two basics: first, check whether there are *good reasons* for what you do (not just prejudice or mood); second, treat everyone’s interests as *equally important* (*impartiality*).',
        deepSignificance:
          'This compact framework gives applied ethics a neutral starting line accessible to religious and secular citizens alike. It filters out arbitrary egoism, nepotism, and unexamined bias by demanding public, universalizable justification for moral actions—crucial in public life and governance.',
        simpleHi:
          'बड़े सिद्धांतों पर बहस से पहले Rachels कहते हैं कि ethics की दो बुनियादी बातें ज़रूरी हैं: अपने फैसले के पीछे *सही तर्क* हो (सिर्फ़ गुस्सा या पक्षपात नहीं), और हर प्रभावित व्यक्ति के हित को *बराबर अहमियत* (*impartiality*) दी जाए। यही सोच public life और governance में पक्षपात रोकने का सबसे साफ पैमाना देती है।',
      },
      {
        term: 'Critique of Cultural Relativism',
        plainMeaning:
          'Different cultures really do have different customs—some eat pork, others don’t. But just because people *disagree* about an answer doesn’t mean there is no right answer, just like disagreeing about whether the Earth is flat doesn’t make flat-Earth true.',
        deepSignificance:
          'Rachels diagnoses the fatal flaw in inferring a normative claim (“there is no objective truth”) from a descriptive fact (“cultures disagree”). Worse, *cultural relativism* implies we could never criticize brutal practices like slavery or caste discrimination inside our own society, nor recognize genuine moral progress.',
        simpleHi:
          'अलग-अलग देशों और समाजों के रीति-रिवाज़ अलग होते हैं, पर सिर्फ़ लोगों की *राय अलग होने* से यह साबित नहीं होता कि सही और गलत कुछ है ही नहीं—जैसे पहले कुछ लोग धरती को चपटा मानते थे। Rachels बताते हैं कि अगर *cultural relativism* मान लें, तो हम अपने ही समाज में गुलामी या भेदभाव जैसी बुराइयों को गलत नहीं कह पाएँगे और न ही किसी नैतिक सुधार को प्रगति मान पाएँगे।',
      },
      {
        term: 'Killing vs. Letting Die (The Smith and Jones Case)',
        plainMeaning:
          'Smith drowns his young cousin in a bathtub for an inheritance; Jones walks in planning the exact same murder, sees the cousin slip and hit his head, and stands by watching him drown. Even though Smith *killed* and Jones only *let die*, both are equally horrible—showing the bare difference doesn’t settle morality by itself.',
        deepSignificance:
          'This famous *bare-difference argument* revolutionized bioethics by showing that intentions, motives, and consequences—not merely action versus omission—determine moral wrongness. In cases of terminal suffering, *active* euthanasia may therefore sometimes be kinder than prolonged *passive* withdrawal of care.',
        simpleHi:
          'Smith जायदाद के लिए अपने छोटे चचेरे भाई को bathtub में डुबो देता है, और Jones भी ठीक यही करने आता है लेकिन देखता है कि बच्चा खुद फिसलकर डूब रहा है और वह बस खड़े होकर देखता रहता है। Rachels पूछते हैं: एक ने *मारा* और दूसरे ने *मरने दिया*, पर क्या Jones किसी तरह बेहतर इंसान है? इसी से उन्होंने दिखाया कि असली नैतिक फर्क इरादे और नतीजे से तय होता है, सिर्फ़ “कुछ करने” या “न करने” से नहीं।',
      },
      {
        term: 'Biological Life vs. Biographical Life',
        plainMeaning:
          'A person’s heart and lungs can keep working on machines (*biological life*), even after all memory, feeling, and ability to experience joy or relationships are permanently gone (*biographical life*). Morality cares most deeply about *having a life*, not merely being biologically alive.',
        deepSignificance:
          'In *The End of Life*, this distinction provides a philosophical basis for respecting patient autonomy, advance directives, and end-of-life dignity in medical ethics. It shifts debates away from rigid vitalism (“keep the body alive at any cost”) toward the lived story and well-being of the person.',
        simpleHi:
          'Machines के सहारे किसी शरीर की साँस और धड़कन चलती रह सकती है (*biological life*), लेकिन यादें, एहसास और रिश्ते खत्म हो जाएँ तो असल में ज़िंदगी की कहानी (*biographical life*) थम चुकी होती है। Rachels कहते हैं कि ethics की असली चिंता सिर्फ़ ज़िंदा शरीर रखने की नहीं, बल्कि व्यक्ति की गरिमा और सुख-दुख के अनुभव की है।',
      },
      {
        term: 'Moral Individualism',
        plainMeaning:
          'You don’t give a dog the right to vote (dogs can’t understand elections), yet it would be cruel to torture a dog (dogs *do* feel pain). Under *moral individualism*, how we treat any being should match its real traits and capacities—not merely what species group it belongs to.',
        deepSignificance:
          'Inspired by Darwin’s continuity between species, Rachels challenges traditional *speciesism* and theological arguments that reserve absolute moral dignity exclusively for *Homo sapiens*. Every capacity—suffering, self-awareness, rationality—justifies specific corresponding duties without drawing an arbitrary wall around humanity.',
        simpleHi:
          'हम कुत्ते को vote देने का अधिकार नहीं देते क्योंकि वह चुनाव नहीं समझता, पर उसे दर्द देना गलत है क्योंकि वह *दर्द महसूस करता है*। यही *moral individualism* है: किसी जीव के साथ कैसा व्यवहार हो, यह उसकी species के ठप्पे से नहीं, बल्कि उसकी असली क्षमताओं के हिसाब से तय होना चाहिए। Darwin के बाद यह सोच *speciesism* को एक शांत पर मजबूत चुनौती देती है।',
      },
    ],
    contributions:
      'James Rachels helped turn contemporary applied ethics from a quiet side-topic into a vital public discipline read by doctors, lawyers, policymakers, and millions of students worldwide. His *Elements of Moral Philosophy* (later updated by his son Stuart Rachels) remains one of the most widely assigned introductions to ethics on Earth. His *Smith and Jones* case is taught in virtually every medical-ethics and public-ethics classroom, while *Created from Animals* reshaped debates on animal welfare and Darwinian ethics. Above all, he left a lasting model of civic philosophy: stay calm, avoid jargon, check your reasons, and follow the argument wherever fairness leads.',
    contributionsHi:
      'James Rachels ने आधुनिक applied ethics को एक शांत कोने से निकालकर doctors, lawyers, policymakers और करोड़ों students की ज़रूरी बहस बना दिया। उनकी किताब *Elements of Moral Philosophy* (जिसे बाद में उनके बेटे Stuart Rachels ने update किया) दुनिया भर में ethics की सबसे ज़्यादा पढ़ी जाने वाली किताब है। उनका *Smith and Jones* वाला example लगभग हर medical ethics और public ethics class में पढ़ाया जाता है। सबसे बड़ी बात यह कि उन्होंने एक आदर्श तरीका सिखाया: शांत रहो, आसान बोलो, तर्क जाँचो और जहाँ ईमानदारी ले जाए वहाँ जाओ।',
    trivia: [
      'Rachels’s famous essay “Active and Passive Euthanasia” (1975) was published not in a philosophy journal, but in the *New England Journal of Medicine*—ensuring doctors themselves had to read and debate it directly.',
      'His son, Stuart Rachels, became not only a philosopher who updated his father’s classic ethics textbook after 2003, but also a grandmaster-level chess champion who won the U.S. Chess Championship co-title in 1989.',
      'In *The Elements of Moral Philosophy*, Rachels uses the quirky, memorable example of *Baby Theresa*—alongside the *Callatians and Greeks* from Herodotus—to show how real emotions often mix with hidden logical assumptions.',
    ],
    triviaHi: [
      'Rachels का मशहूर लेख “Active and Passive Euthanasia” (1975) किसी philosophy journal में नहीं, बल्कि सीधे *New England Journal of Medicine* में छपा ताकि doctors खुद इस पर बहस करें।',
      'उनके बेटे Stuart Rachels भी philosopher बने और उन्होंने अपने पिता की किताब के नए editions निकाले—साथ ही वे chess के जबरदस्त खिलाड़ी थे जिन्होंने 1989 में U.S. Chess Championship भी साझा रूप से जीती।',
      'अपनी textbook में Rachels आम भाषा में Herodotus के *Callatians and Greeks* और *Baby Theresa* जैसे यादगार उदाहरण देकर समझाते हैं कि हमारी भावनाओं के पीछे कौन से छुपे हुए तर्क काम करते हैं।',
    ],
    memorableQuote: {
      text: 'The conscientious moral agent is someone who is concerned impartially with the interests of everyone affected by what he or she does.',
      source: 'The Elements of Moral Philosophy (1986)',
    },
  },

  // =========================================================================
  // 66. ALVIN PLANTINGA
  // =========================================================================
  {
    id: 's2_p66',
    semester: 2,
    name: 'Alvin Plantinga',
    era: '1932–Present (Contemporary Analytic Philosophy of Religion & Epistemology)',
    region: 'Michigan & Indiana, United States',
    tradition: 'Western',
    school: 'Analytic Philosophy of Religion & Reformed Epistemology',
    tagline: 'The sharp analytic thinker who used modal logic to defend free will, knowledge, and religious belief on philosophy’s toughest battleground.',
    taglineHi: 'वे तेज़ analytic दार्शनिक जिन्होंने modal logic के ज़रिए free will, ज्ञान और धार्मिक विश्वास का बड़े तार्किक ढंग से बचाव किया।',
    relatedCourses: [
      { courseId: 'sem2_ge_7', code: 'GE 7', title: 'Exploring Philosophy Through Films' },
    ],
    lifeAndContext:
      'Born on November 15, 1932, in Ann Arbor, Michigan, Alvin Plantinga grew up in a Dutch Reformed family where lively dinner-table debates about theology and philosophy were everyday entertainment. He studied at Calvin College and earned his Ph.D. at Yale University in 1958, arriving at a time when mainstream analytic philosophy largely treated religious belief as irrational or meaningless. Over a long career at Wayne State University, Calvin College, and the University of Notre Dame—where he served as John A. O’Brien Professor of Philosophy and directed the Center for Philosophy of Religion—Plantinga almost single-handedly helped revive philosophy of religion as a rigorous, prestigious analytic field. Warm-hearted, humorous, and famous for outdoor rock climbing, he won deep respect from both Christian thinkers and prominent atheist critics.',
    lifeAndContextHi:
      'Alvin Plantinga का जन्म 15 नवंबर 1932 को America के Michigan राज्य में एक Dutch Reformed परिवार में हुआ, जहाँ खाने की मेज़ पर ही धर्म और दर्शन की मज़ेदार बहसें चलती थीं। उन्होंने 1958 में Yale University से Ph.D. की—उस दौर में जब ज़्यादातर analytic philosophers धर्म की बातों को बिना तर्क का मानने लगे थे। लंबे समय तक Calvin College और University of Notre Dame में पढ़ाते हुए उन्होंने philosophy of religion को फिर से गंभीर और सम्मानजनक दर्जा दिलाया। वे हँसमुख स्वभाव के हैं, rock climbing के शौकीन हैं और उनके कट्टर atheist विरोधी भी उनकी तेज़ बुद्धि की तारीफ करते हैं।',
    majorWorks: [
      {
        title: 'God and Other Minds',
        yearOrEra: '1967',
        easySummary:
          'Plantinga puts traditional arguments for and against God under a razor-sharp lens, then draws a daring analogy: our belief in God is in the exact same logical boat as our everyday belief that *other people have minds*. Neither can be proved purely from scratch, yet believing both is entirely rational.',
        easySummaryHi:
          'इसमें Plantinga ईश्वर के पक्ष और विपक्ष के पुराने तर्कों की बारीक जाँच करते हैं और एक कमाल की तुलना करते हैं: ईश्वर में विश्वास ठीक वैसा ही है जैसा यह मानना कि *दूसरों के पास भी मन (minds) है*। दोनों को शून्य से पूरी तरह साबित करना मुश्किल है, फिर भी दोनों को मानना पूरी तरह समझदारी भरा है।',
      },
      {
        title: 'God, Freedom, and Evil',
        yearOrEra: '1974',
        easySummary:
          'In his most accessible classic, Plantinga replies directly to J. L. Mackie’s logical problem of evil with the famous *Free Will Defense*, showing it is logically possible that even an all-powerful God could not create truly free creatures guaranteed never to do wrong. It also presents his refined *modal ontological argument*.',
        easySummaryHi:
          'अपनी सबसे आसान और मशहूर किताब में Plantinga सीधे J. L. Mackie के problem of evil का जवाब अपने *Free Will Defense* से देते हैं। वे दिखाते हैं कि तर्क के हिसाब से यह संभव है कि सर्वशक्तिमान ईश्वर भी ऐसे आज़ाद इंसान न बना सके जो कभी गलत चुन ही न सकें।',
      },
      {
        title: 'Warranted Christian Belief',
        yearOrEra: '2000',
        easySummary:
          'The crowning third volume of his epistemology trilogy develops *proper functionalism*: a belief counts as knowledge (*warranted*) when reliable mental faculties work properly in the right environment. On this view, belief in God can be *properly basic*—like remembering breakfast—without needing syllogistic proof first.',
        easySummaryHi:
          'अपनी epistemology trilogy की इस तीसरी किताब में Plantinga *proper functionalism* रखते हैं: कोई विश्वास तब ज्ञान (*warranted*) बनता है जब हमारे सही दिमाग़ी उपकरण ठीक माहौल में सही ढंग से काम करें। वे कहते हैं कि ईश्वर में विश्वास भी नाश्ता याद रहने जैसा *properly basic* हो सकता है।',
      },
      {
        title: 'Where the Conflict Really Lies: Science, Religion, and Naturalism',
        yearOrEra: '2011',
        easySummary:
          'Examining evolution, quantum physics, and neuroscience, Plantinga argues there is only *superficial* conflict between science and religion, yet a *deep* conflict between science and atheistic *naturalism*. Through his *Evolutionary Argument Against Naturalism*, he asks why unguided survival-focused brains should reliably discover deep truth.',
        easySummaryHi:
          'Evolution, physics और neuroscience की चर्चा करते हुए Plantinga कहते हैं कि असली गहरा टकराव विज्ञान और धर्म में नहीं, बल्कि विज्ञान और *naturalism* (भौतिकवाद) में है। वे पूछते हैं कि अगर दिमाग़ सिर्फ़ ज़िंदा रहने के लिए बना हो, तो हम उस पर गहरी सच्चाई जानने के लिए भरोसा क्यों करें?',
      },
    ],
    coreIdeas:
      'Plantinga asks a bracing epistemological question: why should every sensible belief have to sit on top of a courtroom pile of proofs? You do not run a formal argument before trusting your memory of yesterday or feeling sure that your friend has thoughts—such beliefs are *properly basic*. Using sleek *possible-worlds* logic, Plantinga famously disarmed the claim that evil *logically disproves* an all-good, all-powerful God, arguing that genuine love and goodness require freedom, and freedom always carries risk. Even for readers who disagree with his religious conclusions, his razor-sharp questions about free will, reality, and whether our own minds are trustworthy make him a superstar in philosophy-through-film discussions about illusion and truth.',
    coreIdeasHi:
      'Plantinga एक सीधा पर ज़बरदस्त सवाल पूछते हैं: हर समझदार बात को मानने से पहले सबूतों का ढेर लगाना ही क्यों ज़रूरी है? जैसे कल का नाश्ता याद रखने या दोस्त के पास मन होने पर हम तर्क नहीं करते, वैसे ही कुछ विश्वास *properly basic* होते हैं। *Possible-worlds* logic से उन्होंने यह दावा तोड़ दिया कि बुराई का होना ईश्वर के न होने का पक्का तार्किक सबूत है—उनके मुताबिक़ सच्चे प्यार के लिए आज़ादी चाहिए, और आज़ादी में गलती का खतरा हमेशा रहता है। चाहे कोई उनके धर्म से सहमत हो या न हो, illusions, free will और मन के भरोसे पर उनके सवाल *Matrix* जैसी फिल्मों की चर्चा में भी कमाल काम आते हैं।',
    majorConcepts: [
      {
        term: 'Free Will Defense (Transworld Depravity)',
        plainMeaning:
          'Even an all-powerful cook cannot bake a round square, and even an all-powerful God cannot *force* someone to freely choose good—because forced goodness is not free at all! So a world containing genuinely free humans always carries the possibility of evil.',
        deepSignificance:
          'Plantinga’s 1974 defense directly answered J. L. Mackie’s *logical problem of evil* by showing no contradiction exists between omnipotence, omnibenevolence, and evil. His ingenious modal concept of *transworld depravity* shows it is logically possible that *every* free creature God could create would freely go wrong at least once in any possible world.',
        simpleHi:
          'सर्वशक्तिमान ईश्वर भी किसी इंसान को *ज़बरदस्ती* अच्छा चुनने के लिए मजबूर नहीं कर सकता, क्योंकि ज़बरदस्ती की गई अच्छाई आज़ादी नहीं होती। Plantinga ने अपने *Free Will Defense* से J. L. Mackie को जवाब दिया कि बुराई और ईश्वर के बीच कोई पक्का तार्किक विरोधाभास नहीं है। उनके *transworld depravity* विचार के मुताबिक़ यह संभव है कि कोई भी आज़ाद इंसान किसी न किसी मौके पर गलत चुन ले।',
      },
      {
        term: 'Reformed Epistemology & Properly Basic Beliefs',
        plainMeaning:
          'You believe “I ate toast this morning” or “that tree is outside” immediately, without deriving it from simpler math equations. Plantinga argues that believing in God—or moral truths—can work the exact same *properly basic* way rather than needing formal proofs first.',
        deepSignificance:
          'Attacking *classical foundationalism* as self-defeating (since classical foundationalism itself fails its own strict test of being self-evident, incorrigible, or evident to the senses), Reformed Epistemology frees reasonable belief from *evidentialism*. Of course, Plantinga stresses that basic beliefs are still *defeasible*—open to rational criticism or counter-evidence.',
        simpleHi:
          'हम “मैंने सुबह नाश्ता किया” या “बाहर एक पेड़ है” सीधे मान लेते हैं, बिना किसी formula के—इन्हें *properly basic beliefs* कहते हैं। Plantinga ने *classical foundationalism* की यह कहकर आलोचना की कि वह खुद अपनी ही कसौटी पर खरा नहीं उतरता। हालाँकि वे यह भी कहते हैं कि basic विश्वास भी आलोचना और नए सबूतों के लिए खुले (*defeasible*) रहते हैं।',
      },
      {
        term: 'Warrant & Proper Functionalism',
        plainMeaning:
          'A broken clock might accidentally show the right time twice a day, so being *right* isn’t enough to be *knowledge*. Knowledge requires *warrant*—your mental tools working as designed, in the environment they fit, aiming at truth.',
        deepSignificance:
          'Responding to Gettier problems in analytic epistemology, Plantinga defines *warrant* as the quality that turns true belief into knowledge. A belief has warrant when produced by cognitive faculties functioning properly according to a good design plan in a congenial epistemic environment successfully aimed at truth (not merely wishful thinking).',
        simpleHi:
          'एक बंद घड़ी दिन में दो बार सही समय दिखा सकती है, पर उसे असली ज्ञान नहीं कहेंगे। Knowledge के लिए *warrant* चाहिए—मतलब आपके दिमाग़ के औज़ार ठीक से, सही माहौल में और सच खोजने के मकसद से काम कर रहे हों (*proper functionalism*)। यह विचार सिर्फ़ सही अंदाज़ा लगाने और असली ज्ञान के बीच साफ फर्क बताता है।',
      },
      {
        term: 'Evolutionary Argument Against Naturalism (EAAN)',
        plainMeaning:
          'Evolution rewards brains that help you *survive*—like running away from tigers—not necessarily brains built to solve truth accurately. If *both* blind evolution and strict materialism (*naturalism*) are true, Plantinga argues, we lose our good reason to trust our own reasoning—including our belief in naturalism itself!',
        deepSignificance:
          'EAAN acts as an epistemic *undercutting defeater* for naturalism: it tries to show that the probability of reliable human cognitive faculties given naturalism and unguided evolution (P(R | N ∧ E)) is low or inscrutable. Critics fiercely debate how tightly true beliefs track survival, making this one of the most celebrated arguments in contemporary philosophy.',
        simpleHi:
          'Evolution का मकसद हमें *ज़िंदा रखना* है (जैसे शेर से भागना), न कि हमें हर गहरा सच सिखाना। Plantinga तर्क देते हैं कि अगर सिर्फ़ अंधा evolution और भौतिकवाद (*naturalism*) ही सच हो, तो हमें अपने ही दिमाग़ की सोच पर भरोसा करने की पक्की वजह नहीं बचती—और तब खुद naturalism पर भी भरोसा डगमगा जाता है! यही उनकी मशहूर *EAAN* है, जिस पर आज भी ज़बरदस्त बहस चलती है।',
      },
      {
        term: 'Modal Ontological Argument',
        plainMeaning:
          'Imagine a being so grand that it exists not just in our universe, but across *every possible reality* (*necessary existence*). Using the logic of possibilities, Plantinga argues: if it is merely *possible* that such a maximally great being exists, then by logic it must actually exist.',
        deepSignificance:
          'Refining Anselm’s classic ontological argument with modern S5 modal logic, Plantinga separates *maximal excellence* (omniscience, omnipotence, moral perfection in one world) from *maximal greatness* (having maximal excellence in *every* possible world). He modestly notes this doesn’t compel everyone to agree—only that accepting the key premise is fully rational.',
        simpleHi:
          'Anselm के पुराने तर्क को आधुनिक *possible-worlds* (S5 modal) logic से सुधारते हुए Plantinga कहते हैं: अगर किसी *हर संभव दुनिया* में सबसे महान हस्ती (*maximal greatness*) का होना बस *संभव* भी हो, तो तर्क के नियम से वह सच में होनी चाहिए। Plantinga विनम्रता से कहते हैं कि यह तर्क हर किसी को मजबूर नहीं करता, पर इसे मानना पूरी तरह rational ज़रूर है।',
      },
    ],
    contributions:
      'In 1980, *Time* magazine dubbed Alvin Plantinga “America’s leading orthodox Protestant philosopher of God,” and his impact on analytic philosophy stretches far beyond theology. Along with William Alston and Nicholas Wolterstorff, he pioneered *Reformed Epistemology*, reshaping debates over foundationalism, *warrant*, and the Gettier problem. His *Free Will Defense* against J. L. Mackie is widely credited with ending the textbook claim that evil *logically disproves* God, pushing later debates toward the tougher *evidential* problem of evil. He also mentored generations of sharp philosophers at Notre Dame and showed how rigorous modal logic can sit comfortably beside personal humility and warmth.',
    contributionsHi:
      '1980 में *Time* magazine ने Alvin Plantinga को America का सबसे बड़ा Protestant philosopher कहा था, पर उनका असर धर्म से कहीं ज़्यादा पूरी analytic philosophy पर है। उन्होंने *Reformed Epistemology* शुरू करके ज्ञान के आधार और Gettier problem जैसी बहसों को नया रूप दिया। J. L. Mackie के खिलाफ उनके *Free Will Defense* ने यह पुराना textbook दावा लगभग खत्म कर दिया कि बुराई से ईश्वर के न होने का *पक्का तार्किक सबूत* मिल जाता है। Notre Dame में उन्होंने दर्जनों बेहतरीन philosophers तैयार किए और दिखाया कि कठिन तर्क और विनम्र स्वभाव साथ-साथ चल सकते हैं।',
    trivia: [
      'Plantinga is an enthusiastic lifelong rock climber who even wrote a playful 1969 article titled “Why Climb Mountains?”—and continued climbing steep cliffs well into his later years.',
      'In 1984, he delivered a famous, witty lecture at Notre Dame titled “Advice to Christian Philosophers,” urging them to think boldly and independently rather than blindly chasing whatever intellectual fashion dominated secular departments.',
      'He served as President of the American Philosophical Association (Central Division) and received the prestigious Templeton Prize in 2017 for his decades of work on philosophy, science, and religion.',
    ],
    triviaHi: [
      'Plantinga ज़िंदगी भर rock climbing के बड़े शौकीन रहे—उन्होंने 1969 में “Why Climb Mountains?” नाम का एक मज़ेदार लेख भी लिखा और बढ़ती उम्र में भी पहाड़ों पर चढ़ाई करते रहे।',
      '1984 में उन्होंने “Advice to Christian Philosophers” नाम का मशहूर भाषण दिया, जिसमें उन्होंने युवाओं से कहा कि वे किसी trend की नकल करने के बजाय निडर होकर खुद सोचें।',
      'उन्हें 2017 में विज्ञान, धर्म और दर्शन के क्षेत्र में काम के लिए प्रतिष्ठित Templeton Prize से सम्मानित किया गया।',
    ],
    memorableQuote: {
      text: 'There is superficial conflict but deep concord between science and theistic religion, but superficial concord and deep conflict between science and naturalism.',
      source: 'Where the Conflict Really Lies (2011)',
    },
  },

  // =========================================================================
  // 67. J. L. MACKIE
  // =========================================================================
  {
    id: 's2_p67',
    semester: 2,
    name: 'J. L. Mackie',
    era: '1917–1981 CE (20th-Century Analytic Metaethics & Philosophy of Religion)',
    region: 'Sydney, Australia & Oxford, England',
    tradition: 'Western',
    school: 'Analytic Philosophy (Moral Error Theory & Empiricism)',
    tagline: 'The razor-sharp skeptic who claimed there are no objective moral values built into the fabric of the universe—we invent right and wrong.',
    taglineHi: 'वे पैने skeptic जिन्होंने कहा कि दुनिया में कोई बने-बनाए objective moral values नहीं हैं—सही और गलत इंसान खुद रचते हैं।',
    relatedCourses: [
      { courseId: 'sem2_ge_7', code: 'GE 7', title: 'Exploring Philosophy Through Films' },
      { courseId: 'sem3_dse_35', code: 'DSE 35', title: 'Metaethics' },
    ],
    lifeAndContext:
      'Born in Sydney, Australia, John Leslie Mackie studied classics and philosophy under the tough realist thinker John Anderson at the University of Sydney before graduating from Oxford University. During World War II, he served as an officer in the British Army in the Middle East and Italy, then held university chairs across Sydney, Otago (New Zealand), and York before returning to Oxford as a Fellow of University College. Mackie stood out for his fearless, crystal-clear skepticism and zero tolerance for woolly metaphysics—tackling morality, causation, consciousness, and the existence of God in plain, brisk prose. Sadly, he passed away at sixty-four in Oxford, leaving behind some of the most debated arguments in modern analytic philosophy.',
    lifeAndContextHi:
      'J. L. Mackie का जन्म Australia के Sydney शहर में हुआ था, जहाँ उन्होंने University of Sydney में प्रसिद्ध realist विचारक John Anderson से पढ़ाई की और फिर Oxford University पहुँचे। Second World War में वे सेना में रहे, और बाद में Australia, New Zealand और England की universities में पढ़ाते हुए अंत में Oxford लौटे। वे अपनी साफ, सीधी और बेबाक skepticism के लिए मशहूर थे—चाहे ethics हो, कारण-कार्य (causation), या ईश्वर का सवाल। 64 साल की उम्र में उनके निधन के बावजूद उनके तर्क आज भी analytic philosophy में जमकर पढ़े जाते हैं।',
    majorWorks: [
      {
        title: '“Evil and Omnipotence” (Mind)',
        yearOrEra: '1955',
        easySummary:
          'One of the most famous essays in philosophy of religion, it sharpens the *logical problem of evil* into a clear contradiction: God is all-powerful, God is all-good, and yet evil exists. Mackie examines classic defenses—including free will—and argues none completely removes the tension.',
        easySummaryHi:
          'यह धर्म-दर्शन का सबसे मशहूर लेख है, जो *logical problem of evil* को एकदम साफ ढंग से रखता है: ईश्वर सर्वशक्तिमान है, ईश्वर पूरी तरह अच्छा है, और फिर भी दुनिया में बुराई है। Mackie इसमें *free will* समेत कई जवाबों की जाँच करते हैं और दिखाते हैं कि यह विरोधाभास आसानी से नहीं हटता।',
      },
      {
        title: 'The Cement of the Universe: A Study of Causation',
        yearOrEra: '1974',
        easySummary:
          'Building on David Hume, Mackie explores what it really means to say one event *causes* another—like a short-circuit causing a house fire. He develops his famous *INUS condition* analysis, showing how causes usually work inside clusters of cooperating factors.',
        easySummaryHi:
          'David Hume की परंपरा को आगे बढ़ाते हुए Mackie इसमें समझाते हैं कि किसी एक घटना को दूसरी का *कारण* कहने का असली मतलब क्या है। वे अपना मशहूर *INUS condition* सिद्धांत देते हैं—जैसे आग सिर्फ़ short-circuit से नहीं, बल्कि oxygen और सूखी लकड़ी जैसी कई चीज़ों के साथ मिलकर लगती है।',
      },
      {
        title: 'Ethics: Inventing Right and Wrong',
        yearOrEra: '1977',
        easySummary:
          'Opening with the blunt line “There are no objective values,” Mackie launches modern *moral error theory*. He argues ordinary moral talk mistakenly assumes built-in cosmic rules (*argument from queerness* and *argument from relativity*), yet defends keeping moral rules as practical human agreements that help society survive.',
        easySummaryHi:
          '“कोई objective values नहीं हैं”—इस सीधी पहली लाइन से शुरू होकर यह किताब आधुनिक *moral error theory* की नींव रखती है। Mackie कहते हैं कि हमारी नैतिक भाषा गलती से मान लेती है कि सही-गलत दुनिया में पहले से मौजूद हैं, पर फिर भी वे इंसानों के भले के लिए इन नियमों को आपसी समझौते की तरह बनाए रखने की सलाह देते हैं।',
      },
      {
        title: 'The Miracle of Theism',
        yearOrEra: '1982 (posthumous)',
        easySummary:
          'Published shortly after his death, this brisk, fair-minded audit tests major arguments for God—cosmological, design, ontological, moral, and miracle reports—plus replies to Alvin Plantinga’s *Free Will Defense*. Mackie concludes the balance of evidence clearly favors atheism.',
        easySummaryHi:
          'उनके निधन के तुरंत बाद छपी इस किताब में Mackie ईश्वर के पक्ष के लगभग हर बड़े तर्क—cosmological, design, ontological, moral और चमत्कारों—की ईमानदार जाँच करते हैं और Alvin Plantinga को भी जवाब देते हैं। अंत में वे मानते हैं कि सबूतों का पलड़ा atheism की तरफ ही झुकता है।',
      },
    ],
    coreIdeas:
      'Mackie starts with a bracing reality check: look around the physical world of atoms, trees, and stars—do you ever bump into a floating cosmic rule reading “Do not steal”? Because everyday moral language claims things are *objectively* wrong regardless of human opinion, yet no such weird objective “ought-particles” exist, Mackie argues our moral beliefs are systematically mistaken (*error theory*). Crucially, he is *not* telling people to go wild and harm others! Right and wrong are practical human *inventions*—like traffic laws—built so selfish, vulnerable people can live together peacefully. The exact same tough-minded clarity drives his critique of God and his famous puzzle of evil, making him a favorite foil for both ethicists and philosophers of film.',
    coreIdeasHi:
      'Mackie एक बहुत सीधा सवाल पूछते हैं: चारों तरफ atoms, पेड़ और तारे देखिए—क्या कहीं “चोरी मत करो” जैसा कोई तैरता हुआ नियम दिखाई देता है? चूँकि हमारी आम भाषा मानती है कि सही-गलत किसी इंसान की राय के बिना भी *objectively* मौजूद हैं, इसलिए Mackie कहते हैं कि हमारे नैतिक दावे बुनियादी तौर पर एक गलती हैं (*error theory*)। लेकिन इसका मतलब यह बिल्कुल नहीं कि लोग जो मन में आए करें! सही और गलत traffic नियमों जैसे इंसान के बनाए ज़रूरी *inventions* हैं, ताकि हम सब मिल-जुलकर सुरक्षित रह सकें। यही बेबाक तर्क वे ईश्वर और बुराई की समस्या पर भी लगाते हैं।',
    majorConcepts: [
      {
        term: 'Moral Error Theory',
        plainMeaning:
          'Saying “murder is objectively wrong” is a bit like saying “unicorns live in the forest”: it makes a clear, genuine claim about reality—not just “Boo, murder!”—yet that claim turns out to be *false* because objective moral facts simply don’t exist.',
        deepSignificance:
          'Error theory is *cognitivist* (moral sentences express truth-apt beliefs, unlike emotivism) yet *anti-realist* (all positive first-order moral assertions are uniformly false). Mackie separates *first-order* morality (deciding how to live) from *second-order* metaethics (asking whether objective values exist), arguing we can remain skeptics in theory while still inventing cooperative rules in practice.',
        simpleHi:
          '“हत्या objectively गलत है” कहना बिल्कुल “जंगल में unicorns रहते हैं” कहने जैसा है—यह एक साफ दावा है, सिर्फ़ भावना नहीं, पर यह *गलत* साबित होता है क्योंकि दुनिया में objective moral facts मौजूद नहीं हैं। यही *moral error theory* है। दिलचस्प बात यह है कि Mackie इसे मानकर भी रोज़ की ज़िंदगी में आपसी समझौते से नैतिक नियम बनाने की बात करते हैं।',
      },
      {
        term: 'Argument from Queerness',
        plainMeaning:
          'Imagine discovering a strange rule-stone floating in space that somehow forces every passerby to obey it—sounds bizarre, right? Mackie says *objective values* would have to be just that weirdly different from everything else in the scientific world (*metaphysical queerness*), and we’d need a magical sixth sense to detect them (*epistemological queerness*).',
        deepSignificance:
          'This famous two-pronged argument combines metaphysics and epistemology. First, objective values with built-in “to-be-pursuedness” (*intrinsic prescriptivity*) look unlike ordinary facts studied by science; second, we have no credible faculty explaining how brains could perceive them, making anti-realism simpler and more natural.',
        simpleHi:
          'सोचिए अगर हवा में कोई जादुई पत्थर तैरता हो जो हर देखने वाले को हुक्म दे कि “मुझे मानो”—कितना अजीब लगेगा न? Mackie कहते हैं कि अगर *objective values* सच में होतीं, तो वे विज्ञान की बाकी दुनिया से इतनी अजीब (*metaphysically queer*) होतीं, और उन्हें समझने के लिए किसी जादुई छठी इंद्री (*epistemologically queer*) की ज़रूरत पड़ती। इसलिए उन्हें इंसानी बनावट मानना कहीं ज़्यादा आसान और सीधा है।',
      },
      {
        term: 'Argument from Relativity',
        plainMeaning:
          'Cultures sharply disagree about marriage, diet, honor, and punishment. Mackie notes the simplest reason for such fierce, lasting disagreement isn’t that some societies are “morally blind,” but simply that people inherit different ways of life.',
        deepSignificance:
          'Carefully framed as an *inference to the best explanation*, Mackie’s version avoids the lazy fallacy attacked by Rachels: disagreement alone doesn’t *prove* there is no moral truth (people also disagree in physics). Rather, moral disputes look far more like clashes of social custom than imperfect measurements of an independent reality.',
        simpleHi:
          'अलग-अलग समाजों में शादी, खान-पान और सज़ा को लेकर बहुत गहरे मतभेद हैं। Mackie सीधे यह नहीं कहते कि मतभेद से सब झूठा हो गया, बल्कि वे *best explanation* देते हैं: ऐसे लंबे मतभेद किसी छुपे हुए सत्य को न देख पाने के बजाय इसलिए होते हैं क्योंकि अलग-अलग समाज अपने जीवन-तरीकों से नियम बनाते हैं।',
      },
      {
        term: 'Logical Problem of Evil & The Paradox of Omnipotence',
        plainMeaning:
          'If an engineer is totally good and totally powerful, why does the building collapse on innocent people? Mackie asks whether the three claims—(1) God is omnipotent, (2) God is wholly good, and (3) evil exists—can logically stay true together without sneaking in a hidden contradiction.',
        deepSignificance:
          'Mackie’s 1955 paper *Evil and Omnipotence* triggered decades of brilliant back-and-forth with Alvin Plantinga. Mackie argued that if God could make humans who *freely* choose good on one occasion, why not make humans who *freely* choose good *every* time?—a claim Plantinga later challenged with *transworld depravity*.',
        simpleHi:
          'अगर कोई creator पूरी तरह अच्छा और सर्वशक्तिमान है, तो मासूम लोगों पर इतनी तकलीफें क्यों आती हैं? Mackie का 1955 वाला लेख इन तीन बातों—(1) ईश्वर सर्वशक्तिमान है, (2) पूरी तरह अच्छा है, और (3) बुराई मौजूद है—के बीच गहरा तार्किक विरोधाभास दिखाता है। इसी के जवाब में बाद में Alvin Plantinga ने अपना मशहूर *Free Will Defense* लिखा था।',
      },
      {
        term: 'INUS Condition (Causation)',
        plainMeaning:
          'Suppose a short-circuit starts a house fire. Was it *necessary* (lightning could also start a fire) or *sufficient* alone (without oxygen or wood, no fire)? No—it was an **I**nsufficient but **N**ecessary part of a condition that is **U**nnecessary but **S**ufficient (*INUS*).',
        deepSignificance:
          'This celebrated acronym from *The Cement of the Universe* reshaped metaphysics and philosophy of science by capturing how real-world causal explanations operate in complex systems—whether in law, history, medicine, or everyday reasoning.',
        simpleHi:
          'मान लीजिए घर में आग एक short-circuit से लगी। न तो यह अकेले काफी था (बिना हवा और लकड़ी के आग न लगती) और न ही यह अकेला रास्ता था (आग बिजली गिरने से भी लग सकती थी)। इसे Mackie ने *INUS condition* नाम दिया—एक छोटे हिस्से के रूप में ज़रूरी कारण, जो आज कानून, विज्ञान और रोज़ की जाँच में बहुत काम आता है।',
      },
    ],
    contributions:
      'J. L. Mackie is a towering figure in late 20th-century analytic philosophy whose crisp, unpretentious arguments reshaped three separate subfields at once: *metaethics* (launching modern moral error theory), *philosophy of religion* (setting up the classic logical problem of evil), and *metaphysics* (formulating the INUS theory of causation). His debates with Alvin Plantinga over free will and evil, and his clash with moral realists over the *argument from queerness*, remain mandatory reading in universities worldwide. Even philosophers who strongly reject his skepticism agree that if your theory cannot survive Mackie’s questions, it needs serious repair.',
    contributionsHi:
      'J. L. Mackie ने एक साथ तीन बड़े क्षेत्रों की दिशा बदल दी: *metaethics* (जहाँ उन्होंने आधुनिक *moral error theory* शुरू की), *philosophy of religion* (जहाँ उन्होंने बुराई की समस्या को नया धारदार रूप दिया), और *metaphysics* (*INUS* causation सिद्धांत)। Alvin Plantinga के साथ उनकी बहस और moral realists पर उनका *argument from queerness* आज भी दुनिया की हर बड़ी university में पढ़ाया जाता है। उनके आलोचक भी मानते हैं कि अगर आपका सिद्धांत Mackie के सवालों का सामना नहीं कर सकता, तो उसमें अभी दम नहीं है।',
    trivia: [
      'Even though Mackie rejected objective moral values in theory, friends and colleagues described him as an exceptionally kind, fair-minded, and principled man—proving his own point that rejecting moral realism doesn’t turn someone into a villain.',
      'Mackie’s opening sentence of *Ethics: Inventing Right and Wrong*—“There are no objective values”—is widely regarded as one of the boldest, most memorable first lines in 20th-century philosophy.',
      'He served as a Major in the British Army’s Royal Electrical and Mechanical Engineers during World War II, earning the mention-in-dispatches honor before returning to academic philosophy.',
    ],
    triviaHi: [
      'भले ही Mackie सिद्धांत में *objective moral values* नहीं मानते थे, उनके दोस्त और छात्र बताते हैं कि वे असल ज़िंदगी में बेहद नेक, शांत और ईमानदार इंसान थे।',
      'उनकी किताब *Ethics: Inventing Right and Wrong* की पहली ही लाइन—“There are no objective values”—20वीं सदी की philosophy की सबसे बेबाक और मशहूर शुरुआती लाइनों में गिनी जाती है।',
      'Second World War के दौरान वे British सेना में officer थे और युद्ध के बाद ही फिर से पूरी तरह दर्शन पढ़ाने की दुनिया में लौटे।',
    ],
    memorableQuote: {
      text: 'There are no objective values.',
      source: 'Ethics: Inventing Right and Wrong (1977), Chapter 1 opening line',
    },
  },

  // =========================================================================
  // 68. MARK COECKELBERGH
  // =========================================================================
  {
    id: 's2_p68',
    semester: 2,
    name: 'Mark Coeckelbergh',
    era: '1975–Present (Contemporary Philosophy of Technology & AI Ethics)',
    region: 'Leuven, Belgium & Vienna, Austria',
    tradition: 'Western',
    school: 'Philosophy of Technology & Relational AI Ethics',
    tagline: 'The philosopher of AI who reminds us that machines never stand alone—they reshape human relationships, power, trust, and democracy.',
    taglineHi: 'AI के वे दार्शनिक जो याद दिलाते हैं कि machines अकेली नहीं होतीं—वे इंसानी रिश्तों, भरोसे, ताकत और democracy को बदलती हैं।',
    relatedCourses: [
      { courseId: 'sem2_sbc_6', code: 'SBC 6', title: 'Philosophizing Artificial Intelligence' },
      { courseId: 'sem4_ge_11', code: 'GE 11', title: 'AI Ethics' },
    ],
    lifeAndContext:
      'Born in Leuven, Belgium, in 1975, Mark Coeckelbergh studied philosophy at KU Leuven and earned his Ph.D. at the University of Birmingham in 2004, blending moral philosophy, political theory, and hands-on curiosity about emerging technologies. After teaching in the Netherlands and the United Kingdom—including serving as Professor of Technology and Social Responsibility at De Montfort University—he became Professor of Philosophy of Media and Technology at the University of Vienna. Serving also as a former President of the Society for Philosophy and Technology and contributing to European Union AI policy discussions, he bridges academic theory with real-world regulation. His lively, readable books have made him one of Europe’s most widely cited voices on robotics, chatbots, and the future of democratic life.',
    lifeAndContextHi:
      'Mark Coeckelbergh का जन्म 1975 में Belgium के Leuven शहर में हुआ और उन्होंने 2004 में University of Birmingham से Ph.D. की। Netherlands और UK में पढ़ाने के बाद वे University of Vienna में Philosophy of Media and Technology के Professor बने। वे Society for Philosophy and Technology के अध्यक्ष भी रहे और European Union की AI policy से जुड़ी चर्चाओं में भी शामिल रहे हैं। उनकी साफ और दिलचस्प किताबों ने उन्हें robots, chatbots और AI के दौर की democracy पर दुनिया के सबसे पढ़े जाने वाले विचारकों में से एक बना दिया है।',
    majorWorks: [
      {
        title: 'Growing Moral Relations: Critique of Moral Status Ascription',
        yearOrEra: '2012',
        easySummary:
          'Traditional ethics decides whether animals or robots deserve moral care by checking a checklist of internal traits like “intelligence” or “feeling.” Coeckelbergh flips that view, arguing moral concern actually grows out of our lived *social relations*, language, and interactions.',
        easySummaryHi:
          'पुरानी ethics यह तय करने के लिए “दिमाग़” या “दर्द महसूस करने” जैसी अंदरूनी खूबियों की list बनाती थी कि किसे नैतिक अधिकार मिले। Coeckelbergh इस नज़रिए को पलटकर कहते हैं कि नैतिक सम्मान असल में हमारे *social relations*, भाषा और आपसी बातचीत से बढ़ता है।',
      },
      {
        title: 'AI Ethics',
        yearOrEra: '2020',
        easySummary:
          'Published in the MIT Press Essential Knowledge series, this crisp guide explains how AI works alongside its biggest ethical headaches: bias, privacy, transparency, automation, autonomous weapons, and moral responsibility. It connects headline tech news right back to timeless questions about justice and human dignity.',
        easySummaryHi:
          'MIT Press की इस बहुत आसान किताब में Coeckelbergh बताते हैं कि AI कैसे काम करता है और उससे जुड़े बड़े नैतिक सवाल क्या हैं—जैसे bias, privacy, transparency, नौकरियों पर असर और ज़िम्मेदारी। वे आज की tech खबरों को सीधे न्याय और इंसानी गरिमा के पुराने दार्शनिक सवालों से जोड़ते हैं।',
      },
      {
        title: 'The Political Philosophy of AI: An Introduction',
        yearOrEra: '2022',
        easySummary:
          'Moving beyond narrow “bug-fixing” ethics, this book asks who holds power when algorithms decide loans, jobs, policing, and public newsfeeds. Coeckelbergh examines AI through classic political concepts—freedom, equality, justice, democracy, and the climate footprint of massive data centers.',
        easySummaryHi:
          'यह किताब सिर्फ़ छोटे technical नियमों से आगे बढ़कर पूछती है कि जब algorithms नौकरी, लोन, पुलिस और खबरों के फैसले लें, तो असली ताकत किसके हाथ में होती है? वे AI को आज़ादी, बराबरी, न्याय, democracy और पर्यावरण के बड़े सवालों के साथ जोड़कर देखते हैं।',
      },
      {
        title: 'Robot Ethics',
        yearOrEra: '2022',
        easySummary:
          'Exploring everything from care robots in nursing homes to delivery drones and robotic companions, Coeckelbergh investigates trust, deception, vulnerability, and work. He warns that the deepest question is not “Can robots become human?” but “What kind of humans do we become around robots?”',
        easySummaryHi:
          'Care robots, drones और companion robots की चर्चा करते हुए वे भरोसा, धोखे, मानवीय कमज़ोरी और काम के भविष्य की जाँच करते हैं। उनका सबसे बड़ा सवाल यह नहीं है कि “क्या robots इंसान बन जाएँगे?”, बल्कि यह है कि “robots के साथ रहते हुए हम कैसे इंसान बन जाएँगे?”',
      },
    ],
    coreIdeas:
      'Coeckelbergh argues that talking about AI as a magical, godlike brain misses the real story—AI is always a **socio-technical** web shaped by human programmers, data, corporations, languages, and power. Instead of asking only what abstract traits hide inside a chip, his *relational turn* focuses on how chatbots, robots, and algorithms change the way we trust, care, speak, and govern ourselves. A machine might not literally feel sad, yet people still grow attached to a convincing AI companion—and governments still hide behind opaque “black-box” decisions. For Coeckelbergh, good AI ethics is therefore never just a computer-science patch; it is a deeply human and democratic choice about the kind of world we want to share.',
    coreIdeasHi:
      'Coeckelbergh कहते हैं कि AI को कोई जादुई या इंसानों से ऊपर दिमाग़ समझना गलत है—AI हमेशा एक **socio-technical** व्यवस्था है, जिसे इंसान, data, कंपनियाँ, भाषा और ताकत मिलकर बनाते हैं। किसी chip के अंदर क्या छुपा है यह पूछने के बजाय उनका *relational* नज़रिया यह देखता है कि chatbots और robots हमारे भरोसे, देखभाल और लोकतंत्र को कैसे बदल रहे हैं। भले ही machine सच में दुखी न हो, लोग एक प्यारे AI companion से जुड़ जाते हैं—और सरकारें कई बार “black-box” algorithms के पीछे छिप जाती हैं। इसलिए AI ethics सिर्फ़ coding की मरम्मत नहीं, बल्कि एक इंसानी और लोकतांत्रिक फैसला है।',
    majorConcepts: [
      {
        term: 'Social-Relational Approach to Moral Status',
        plainMeaning:
          'Instead of asking “Does this robot or pet have a soul or high IQ?” before caring about it, look at how it actually appears inside our lives—like how families bond with a dog or how people speak politely to a companion robot. Moral consideration grows inside real relationships.',
        deepSignificance:
          'Challenging individualistic *properties approaches* (like strict Kantian rationality or pure sentience tests), Coeckelbergh—alongside David Gunkel—grounds ethics in *encounter*, narrative, and linguistic relations inspired by phenomenology, Levinas, and Wittgenstein. This shifts debates on *robot rights* from guessing hidden inner consciousness to examining how treating machines callously affects human moral character.',
        simpleHi:
          'किसी जानवर या robot का सम्मान करने से पहले सिर्फ़ यह पूछने के बजाय कि “क्या इसमें उच्च बुद्धि या आत्मा है?”, यह देखिए कि वह हमारी ज़िंदगी और रिश्तों में कैसी जगह रखता है। यही *social-relational approach* है। Coeckelbergh कहते हैं कि सिर्फ़ *properties* जाँचने के बजाय रिश्तों और बातचीत से ethics तय करना ज़्यादा व्यावहारिक है—क्योंकि किसी robot के साथ क्रूर व्यवहार करने का असर खुद इंसान के स्वभाव पर भी पड़ता है।',
      },
      {
        term: 'The Responsibility Gap & Distributed Responsibility',
        plainMeaning:
          'If a self-driving car crashes, who takes the blame—the coder who wrote the loop, the company that sold the car, the driver who glanced away, or the learning algorithm itself? Because so many hands and opaque systems are involved, accountability can quietly slip through the cracks.',
        deepSignificance:
          'Building on Andreas Matthias’s *responsibility gap*, Coeckelbergh analyzes how machine learning complicates classical Aristotelian conditions of moral responsibility (*control* and *knowledge*). Rather than blaming machines like persons, he argues for *distributed, forward-looking human responsibility* across designers, deployers, regulators, and users—rejecting any excuse to hide behind “the algorithm did it.”',
        simpleHi:
          'अगर कोई self-driving car टकरा जाए, तो ज़िम्मेदारी किसकी होगी—coder की, कंपनी की, बैठे हुए इंसान की या खुद सीखने वाले algorithm की? इसी धुंधलेपन को *responsibility gap* कहते हैं। Coeckelbergh साफ कहते हैं कि machine पर दोष नहीं मढ़ा जा सकता; बल्कि बनाने वालों, बेचने वालों और सरकार के बीच *distributed human responsibility* तय होनी चाहिए ताकि कोई “algorithm ने कर दिया” कहकर बच न सके।',
      },
      {
        term: 'Explainability & Black-Box AI',
        plainMeaning:
          'Imagine a bank rejecting your education loan and answering only: “Our AI said no—and honestly, even we don’t fully know why.” That mysterious locked room where data goes in and verdicts pop out without understandable reasons is *black-box AI*.',
        deepSignificance:
          'In *AI Ethics*, Coeckelbergh treats *transparency* and *explainability* not merely as engineering metrics, but as core moral and democratic rights tied to *epistemic justice* and accountability. Without understandable explanations, citizens cannot challenge unfair bias or hold powerful automated institutions to account.',
        simpleHi:
          'मान लीजिए bank आपका loan reject करके कह दे कि “हमारे AI ने मना किया है, पर क्यों, यह हमें भी ठीक से नहीं पता”—यही *black-box AI* है। Coeckelbergh कहते हैं कि *explainability* सिर्फ़ technical सुविधा नहीं, बल्कि न्याय और democracy के लिए लोगों का हक है। अगर कारण समझ ही न आएँ, तो आम इंसान गलत फैसले या भेदभाव को चुनौती कैसे देगा?',
      },
      {
        term: 'Deception & Performative AI Relationships',
        plainMeaning:
          'When a chatbot types “I really miss you today!” or a care robot smiles warmly at a lonely elder, it creates a powerful illusion of real friendship—even though nobody is home inside the machine. Coeckelbergh asks when comforting illusions cross the line into unhealthy manipulation.',
        deepSignificance:
          'Drawing on phenomenology and philosophy of media, Coeckelbergh shows how human-like design (*anthropomorphism*) exploits our deep evolved tendency to read meaning into voices and faces. Rather than simply banning social AI, he urges honest design, clear boundaries, and protecting human dignity so vulnerable users are not subtly deceived.',
        simpleHi:
          'जब कोई chatbot कहता है “मुझे आज आपकी बहुत याद आई” या कोई robot किसी बुज़ुर्ग की तरफ देखकर मुस्कुराता है, तो असली दोस्ती का भ्रम पैदा होता है—भले ही अंदर कोई एहसास न हो। Coeckelbergh पूछते हैं कि यह दिलासा कब *deception* (धोखे) और manipulation में बदल जाता है। वे robots पर रोक लगाने के बजाय ईमानदार design और कमज़ोर लोगों की सुरक्षा पर ज़ोर देते हैं।',
      },
      {
        term: 'Political Philosophy of AI (Power, Justice & Democracy)',
        plainMeaning:
          'Ethics isn’t just asking “Is this chatbot polite?”—politics asks “Who owns the data, whose voices get boosted, who loses their livelihood, and who gets to vote on the rules?” AI reshapes the playing field of the entire society.',
        deepSignificance:
          'In *The Political Philosophy of AI*, Coeckelbergh widens narrow corporate “ethics checklists” into structural critique: examining algorithmic surveillance, echo chambers that erode public deliberation, concentration of corporate power, environmental costs of energy-hungry models, and participatory governance rooted in *positive freedom* and social justice.',
        simpleHi:
          'सिर्फ़ यह पूछना काफी नहीं है कि “क्या chatbot तमीज़ से बोल रहा है?”—असली राजनीतिक सवाल यह है कि data का मालिक कौन है, किसकी आवाज़ दबाई जा रही है, किसकी नौकरी जा रही है और नियम कौन बना रहा है। Coeckelbergh AI ethics को छोटी checklist से निकालकर democracy, बराबरी, पर्यावरण और सत्ता के सवालों से जोड़ते हैं।',
      },
    ],
    contributions:
      'Mark Coeckelbergh has helped move philosophy of AI away from sci-fi fantasies about killer super-robots toward urgent, grounded questions already shaping classrooms, hospitals, courts, and elections today. His *social-relational approach*—developed alongside thinkers like David Gunkel—stands as a major fresh alternative to traditional trait-based theories of moral status. Through books like *AI Ethics* (translated into numerous languages) and policy work across Europe, he equips both philosophers and computer scientists with a shared everyday vocabulary for bias, accountability, and democratic control. Most importantly, he keeps reminding our digital age that technology is never destiny—it is always a human story we can still steer.',
    contributionsHi:
      'Mark Coeckelbergh ने AI दर्शन को sci-fi फिल्मों के काल्पनिक खिलौना-robots से निकालकर अस्पतालों, अदालतों, स्कूलों और चुनावों के असली सवालों से जोड़ दिया। उनका *social-relational approach* नैतिक अधिकारों पर एक बिल्कुल नया और ताज़ा नज़रिया देता है। *AI Ethics* जैसी आसान किताबों और European policy के काम के ज़रिए उन्होंने philosophers और engineers को बातचीत की एक साझा भाषा दी है। सबसे बड़ी बात यह कि वे हमें याद दिलाते हैं कि technology कोई पत्थर पर लिखी किस्मत नहीं है—उसकी दिशा हम इंसान आज भी बदल सकते हैं।',
    trivia: [
      'Before moving to Vienna, Coeckelbergh taught at De Montfort University in Leicester and at the University of Twente in the Netherlands, becoming a key leader in Europe’s *Dutch–Belgian* empirical turn in philosophy of technology.',
      'His widely used MIT Press primer *AI Ethics* (2020) was written to be read comfortably on a weekend—and has since been translated into over a dozen languages for students, engineers, and policymakers.',
      'Rather than acting like an anti-tech skeptic, Coeckelbergh regularly collaborates directly with roboticists and EU advisory bodies, including work on the ethics of AI, climate sustainability, and democratic participation.',
    ],
    triviaHi: [
      'Vienna आने से पहले उन्होंने Netherlands की University of Twente और UK की De Montfort University में पढ़ाया और technology के दर्शन को असली ज़िंदगी से जोड़ने में बड़ी भूमिका निभाई।',
      'उनकी MIT Press वाली किताब *AI Ethics* (2020) इतनी सीधी और छोटी है कि एक weekend में पढ़ी जा सकती है, और अब तक इसका दर्जनों भाषाओं में अनुवाद हो चुका है।',
      'वे technology से डरने वाले आलोचक नहीं हैं—बल्कि वे लगातार robotics engineers और European Union की policy teams के साथ मिलकर AI को बेहतर और सुरक्षित बनाने पर काम करते हैं।',
    ],
  },
];
