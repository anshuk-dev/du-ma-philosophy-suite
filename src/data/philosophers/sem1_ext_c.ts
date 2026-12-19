import type { PhilosopherProfile } from '../../types/philosopher';

export const SEM1_EXT_C_PHILOSOPHERS: PhilosopherProfile[] = [
  // =========================================================================
  // 1. GAUḌAPĀDA (s1_p33)
  // =========================================================================
  {
    id: 's1_p33',
    semester: 1,
    name: 'Gauḍapāda',
    era: 'c. 6th–7th Century CE',
    region: 'Gauḍa Region (Eastern India)',
    tradition: 'Indian',
    school: 'Early Advaita Vedānta (*Ajātivāda*)',
    tagline: 'The bold Advaita grandfather who argued the world was never truly born—just like a fiery ring made by waving a single torch.',
    taglineHi: 'वे बड़े Advaita आचार्य जिन्होंने कहा कि दुनिया असल में कभी पैदा ही नहीं हुई—जैसे एक जलती मशाल को घुमाने से हवा में झूठा गोल चक्कर दिखता है।',
    relatedCourses: [
      { courseId: 'sem1_dse_5', code: 'DSE 5', title: 'Indian Knowledge System' },
    ],
    lifeAndContext:
      'Gauḍapāda is the earliest systematic thinker of Advaita Vedānta whose main philosophical text survives intact. Little is known for certain about his personal life, though his name likely connects him with the *Gauḍa* region of eastern India (modern Bengal). In the classical Vedāntic lineage (*guru-paramparā*), he is revered as the teacher of Govindapāda and the *paramaguru* (grand-teacher) of the great Śaṅkarācārya. Writing at a moment when Mahāyāna Buddhism—especially Madhyamaka and Yogācāra—dominated Indian debate, Gauḍapāda fearlessly absorbed their sharpest analytical tools to defend the non-dual message of the Upaniṣads.',
    lifeAndContextHi:
      'Gauḍapāda, Advaita Vedānta के सबसे शुरुआती systematic thinker हैं जिनका पूरा philosophical text आज भी सुरक्षित मिलता है। उनकी personal life के बारे में बहुत ज़्यादा पक्की जानकारी नहीं मिलती, पर उनका नाम पूर्वी भारत के *Gauḍa* क्षेत्र (आज के बंगाल) से जोड़ा जाता है। पारंपरिक Vedānta lineage (*guru-paramparā*) में उन्हें Govindapāda का गुरु और महान Śaṅkarācārya का *paramaguru* (परमगुरु) माना जाता है। उस समय भारत में Mahāyāna Buddhism (खासकर Madhyamaka और Yogācāra) की बहसें चरम पर थीं, और Gauḍapāda ने उनके सबसे तेज़ तर्कों का इस्तेमाल करके Upaniṣads की non-dual सच्चाई को मज़बूती से समझाया।',
    majorWorks: [
      {
        title: 'Māṇḍūkya Kārikā (Āgamaśāstra)',
        yearOrEra: 'c. 6th–7th Century CE',
        easySummary:
          'A landmark commentary in 215 Sanskrit verses on the tiny twelve-verse *Māṇḍūkya Upaniṣad*, divided into four chapters: *Āgama*, *Vaitathya*, *Advaita*, and *Alātaśānti*. Using dream analysis and crisp logic, it defends radical non-duality and *Ajātivāda* (the doctrine that nothing is ever truly created).',
        easySummaryHi:
          'छोटे से 12 श्लोकों वाले *Māṇḍūkya Upaniṣad* पर 215 संस्कृत श्लोकों में लिखा गया यह चार अध्यायों (*Āgama*, *Vaitathya*, *Advaita*, और *Alātaśānti*) का मशहूर ग्रंथ है। इसमें सपनों के example और तेज़ तर्क के सहारे *Advaita* और *Ajātivāda* (कि कोई चीज़ असल में पैदा ही नहीं होती) को समझाया गया है।',
      },
      {
        title: 'Sāṅkhya Kārikā Bhāṣya (Traditional Attribution)',
        yearOrEra: 'c. 6th–7th Century CE (authorship debated)',
        easySummary:
          'A lucid, widely studied commentary on Īśvarakṛṣṇa’s *Sāṅkhya Kārikā* that explains *Puruṣa*, *Prakṛti*, the three *guṇas*, and liberation. Modern scholars remain divided on whether this author is the exact same Gauḍapāda who composed the *Māṇḍūkya Kārikā*, since its dualist Sāṅkhya stance differs sharply from radical Advaita.',
        easySummaryHi:
          'Īśvarakṛṣṇa की *Sāṅkhya Kārikā* पर लिखी गई एक आसान और मशहूर टीका, जो *Puruṣa*, *Prakṛti*, तीन *guṇas* और मोक्ष को समझाती है। आज के विद्वानों में बहस है कि इसे लिखने वाले वही Gauḍapāda हैं जिन्होंने *Māṇḍūkya Kārikā* लिखी, क्योंकि Sāṅkhya का dualism और Advaita काफी अलग हैं।',
      },
      {
        title: 'Alātaśānti Prakaraṇa (Chapter 4 of Māṇḍūkya Kārikā)',
        yearOrEra: 'c. 6th–7th Century CE',
        easySummary:
          'Often studied as a standalone philosophical climax, this final chapter uses vivid Buddhist-style arguments and the blazing firebrand analogy (*alāta*) to dismantle ideas of cause, effect, and independent substance. It closes with a calm homage to awakened non-dual awareness.',
        easySummaryHi:
          'यह *Māṇḍūkya Kārikā* का चौथा और सबसे गहरा chapter है, जिसमें जलती हुई मशाल (*alāta*) के शानदार example और Buddhist-style तर्कों से cause, effect और अलग-अलग चीज़ों के होने के विचार को तोड़ा गया है। अंत में यह शांत, जाग्रत non-dual consciousness को नमन करता है।',
      },
    ],
    coreIdeas:
      'Think about waking up from a nightmare in which you were running from a tiger: inside the dream the fear felt completely real, yet once awake you see there was no tiger, no road, and no chase. Gauḍapāda applies that same lens to waking life, noticing that both dreams and waking experiences share features of impermanence and mental construction. Pushing Advaita to its most daring conclusion, he teaches *Ajātivāda*—the doctrine of non-origination—arguing that pure, non-dual consciousness (*Ātman* / *Turīya*) is never born, never changes, and never truly breaks into a universe of separate objects. Just as a single glowing ember swung fast in the dark draws circles that never really exist, one undivided awareness appears to flicker into countless minds and things.',
    coreIdeasHi:
      'सोचिए आप एक डरावने सपने से जागे जिसमें एक शेर आपके पीछे भाग रहा था: सपने के अंदर डर बिल्कुल असली लगता है, पर जागते ही पता चलता है कि न कोई शेर था, न सड़क, न दौड़। Gauḍapāda यही चश्मा हमारी जागती ज़िंदगी पर भी लगाते हैं और कहते हैं कि सपने और जागने की दुनिया दोनों ही अस्थायी हैं और मन की रचना जैसी हैं। Advaita को सबसे आगे ले जाते हुए वे *Ajātivāda* (non-origination) सिखाते हैं—मतलब यह कि एकमात्र शुद्ध consciousness (*Ātman* / *Turīya*) न कभी पैदा होता है, न बदलता है और न सच में अलग-अलग चीज़ों में बंटता है। जैसे अंधेरे में तेज़ी से घुमाई गई एक जलती लकड़ी हवा में गोल घेरा बनाती दिखती है जो असल में कहीं होता नहीं, वैसे ही एक अखंड awareness हमें कई चेहरों और चीज़ों जैसा दिखाई देता है।',
    majorConcepts: [
      {
        term: 'Ajātivāda (Doctrine of Non-Origination)',
        plainMeaning:
          'This is Gauḍapāda’s signature claim that nothing new is ever really produced or destroyed. Just as space inside a jar is never truly "born" when the potter shapes the clay, reality itself never undergoes birth or creation.',
        deepSignificance:
          'Unlike *pariṇāmavāda* (real transformation, as in Sāṅkhya) or *ārambhavāda* (new creation, as in Nyāya), *Ajātivāda* holds that origination is logically incoherent—neither an existing thing nor a non-existent thing can come into being. It later served as the uncompromising metaphysical bedrock beneath Śaṅkara’s *vivartavāda* (apparent appearance).',
        simpleHi:
          '*Ajātivāda* Gauḍapāda की सबसे खास सीख है कि असल में कोई भी नई चीज़ कभी पैदा या खत्म नहीं होती। जैसे घड़ा बन जाने पर उसके अंदर का खाली आकाश (space) असल में "पैदा" नहीं होता, वैसे ही परम सच्चाई का भी कोई जन्म नहीं है। Sāṅkhya के *pariṇāmavāda* और Nyāya के *ārambhavāda* को काटते हुए यह सिद्धांत दिखाता है कि न पहले से मौजूद चीज़ पैदा हो सकती है और न शून्य से कुछ बन सकता है। इसी की नींव पर आगे चलकर Śaṅkara ने अपना *vivartavāda* खड़ा किया।',
      },
      {
        term: 'Turīya (The Fourth State)',
        plainMeaning:
          'Every day you move through three states: waking (*jāgrat*), dreaming (*svapna*), and deep dreamless sleep (*suṣupti*). *Turīya* is not a fourth state coming after them, but the quiet background awareness witnessing all three.',
        deepSignificance:
          'Drawing on the *Māṇḍūkya Upaniṣad*, Gauḍapāda shows that *Turīya* transcends the subject–object split, causation, and sleep-like ignorance (*bīja-nidrā*). Identifying oneself with *Turīya* rather than any passing state resolves the illusion of duality and suffering.',
        simpleHi:
          'हम रोज़ तीन अवस्थाओं से गुज़रते हैं: जागना (*jāgrat*), सपना देखना (*svapna*), और गहरी नींद (*suṣupti*)। *Turīya* इनके बाद आने वाली कोई चौथी हालत नहीं, बल्कि वह शांत background awareness है जो इन तीनों को देख रही होती है। *Māṇḍūkya Upaniṣad* के आधार पर Gauḍapāda दिखाते हैं कि *Turīya* में देखने वाला और देखी जाने वाली चीज़ का भेद खत्म हो जाता है, और यही परम ज्ञान दुख से आज़ादी देता है।',
      },
      {
        term: 'Alātaśānti (Quenching of the Firebrand)',
        plainMeaning:
          'Swing a burning stick in a dark room and your eyes see circles, wavy lines, and shapes of fire. Stop moving it, and nothing vanished—the shapes never existed apart from the single glowing tip.',
        deepSignificance:
          'Borrowed from earlier Buddhist literature (including the *Laṅkāvatāra Sūtra*), the *alāta* analogy lets Gauḍapāda explain phenomenal multiplicity without positing real creation. Consciousness "vibrating" (*spandana*) appears as perceiving subjects and perceived objects, yet when stillness prevails, only non-dual awareness remains.',
        simpleHi:
          'अंधेरे कमरे में एक जलती मशाल घुमाइए तो आपको हवा में गोल चक्कर और लकीरें दिखेंगी। जब मशाल रुक जाती है तो असल में कोई चक्कर खत्म नहीं होता—क्योंकि वह चक्कर सिर्फ एक ही जलती नोक का भ्रम था। Gauḍapāda यह example (जो Buddhist ग्रंथ *Laṅkāvatāra Sūtra* में भी मिलता है) इसलिए देते हैं ताकि समझा सकें कि दुनिया के इतने रूप असली creation नहीं, बल्कि एक ही consciousness की झिलमिलाहट हैं।',
      },
      {
        term: 'Asparśayoga (Yoga of Non-Contact)',
        plainMeaning:
          'Most yogas try to touch, reach, or join something distant. *Asparśayoga* means resting free of grasping—no clinging to objects, feelings, or even spiritual experiences—so the mind settles into pure stillness.',
        deepSignificance:
          'In Chapters 3 and 4 of the *Māṇḍūkya Kārikā*, Gauḍapāda describes *Asparśayoga* as a discipline difficult even for seasoned yogis, because it abandons both fear of "losing oneself" and subtle attachment to bliss (*laya* and *vikṣepa*). It bridges theoretical *Ajātivāda* with direct meditative realization.',
        simpleHi:
          'ज़्यादातर योग किसी चीज़ को पाने या जोड़ने की बात करते हैं, लेकिन *Asparśayoga* का मतलब है किसी भी चीज़ से चिपकना छोड़ देना—न बाहरी चीज़ों से, न विचारों से, और न ध्यान के सुख से। *Māṇḍūkya Kārikā* के तीसरे और चौथे chapter में Gauḍapāda बताते हैं कि यह अभ्यास बड़े योगियों को भी कठिन लगता है, क्योंकि इसमें मन को आलस (*laya*), भटकाव (*vikṣepa*) और खुद को खो देने के डर से भी ऊपर उठना पड़ता है।',
      },
    ],
    contributions:
      'Gauḍapāda transformed Vedānta from loosely linked scriptural reflections into a tightly reasoned philosophical system capable of debating India’s sharpest Buddhist logicians on equal ground. By directly passing his interpretive torch to Govindapāda and Śaṅkarācārya, he laid the cornerstone for classical Advaita Vedānta, one of the most influential schools in global philosophy. His daring synthesis of Upaniṣadic non-dualism with Madhyamaka and Yogācāra dialectic remains a classic case study in cross-school dialogue within the Indian Knowledge System.',
    contributionsHi:
      'Gauḍapāda ने Vedānta को सिर्फ धार्मिक विचारों के संग्रह से निकालकर एक मज़बूत, तर्क-आधारित philosophical system बनाया जो उस दौर के सबसे तेज़ Buddhist दार्शनिकों से बराबरी पर बहस कर सके। उन्होंने अपनी परंपरा Govindapāda और Śaṅkarācārya तक पहुँचाई और classical Advaita Vedānta की सबसे गहरी नींव रखी। Upaniṣads की non-dual सोच और Madhyamaka–Yogācāra के तर्कों का उनका मेल आज भी Indian Knowledge System में संवाद और खुले दिमाग का शानदार उदाहरण माना जाता है।',
    trivia: [
      'Because Chapter 4 of the *Māṇḍūkya Kārikā* opens by praising a figure called *dvipadāṃ varaḥ* ("best of two-legged beings") and uses Buddhist terms like *buddha*, *dharma*, and *alāta*, scholars have debated for over a century how deeply Gauḍapāda drew from Mahāyāna Buddhism.',
      'His famous analogy of waking life being like a dream (*svapna*) directly anticipates later skeptical puzzles—centuries before René Descartes’s Dream Argument.',
      'Śaṅkarācārya’s very first major commentary in the Advaita tradition is often thought to be on Gauḍapāda’s *Māṇḍūkya Kārikā*, where Śaṅkara affectionately honors him as his *paramaguru* (teacher’s teacher).',
    ],
    triviaHi: [
      'क्योंकि *Māṇḍūkya Kārikā* का चौथा chapter *dvipadāṃ varaḥ* ("मनुष्यों में श्रेष्ठ") की स्तुति से शुरू होता है और *buddha*, *dharma* व *alāta* जैसे शब्द इस्तेमाल करता है, विद्वान आज तक बहस करते हैं कि Gauḍapāda पर Mahāyāna Buddhism का कितना गहरा असर था।',
      'जागती दुनिया की सपने (*svapna*) से तुलना करने वाला उनका तर्क René Descartes के मशहूर Dream Argument से सदियों पहले सामने आ चुका था।',
      'माना जाता है कि Śaṅkarācārya ने Advaita परंपरा में सबसे शुरुआती बड़ी टीका Gauḍapāda की *Māṇḍūkya Kārikā* पर ही लिखी थी और उन्हें सम्मान से अपना *paramaguru* कहा था।',
    ],
    memorableQuote: {
      text: 'There is no cessation, no origination, none in bondage, none striving, no seeker after liberation, and none liberated. This is the absolute truth.',
      source: 'Māṇḍūkya Kārikā 2.32 (na nirodho na cotpattir... ityeṣā paramārthatā)',
    },
  },

  // =========================================================================
  // 2. ASAṄGA (s1_p34)
  // =========================================================================
  {
    id: 's1_p34',
    semester: 1,
    name: 'Asaṅga',
    era: 'c. 4th Century CE',
    region: 'Puruṣapura (Gandhāra, modern Peshawar)',
    tradition: 'Indian',
    school: 'Yogācāra / Vijñānavāda Buddhism',
    tagline: 'The master cartographer of the mind who explained how hidden karmic "seeds" quietly shape every world we experience.',
    taglineHi: 'मन के वे महान नक्शानवीस जिन्होंने समझाया कि कैसे हमारे अंदर छिपे कर्म के "बीज" चुपचाप हमारी पूरी दुनिया की समझ गढ़ते हैं।',
    relatedCourses: [
      { courseId: 'sem1_dse_5', code: 'DSE 5', title: 'Indian Knowledge System' },
    ],
    lifeAndContext:
      'Asaṅga (also called Āryāsaṅga) was born into a scholarly Brahmin family in Puruṣapura (modern Peshawar, in ancient Gandhāra) and became one of the most influential thinkers of Mahāyāna Buddhism. He was the elder brother of Vasubandhu—whom Asaṅga famously persuaded to leave the Sarvāstivāda/Sautrāntika fold and embrace Mahāyāna Yogācāra. Initially trained in the early Mahīśāsaka school, Asaṅga grew dissatisfied with purely literal teachings on emptiness and meditated for years in the mountains. According to Buddhist tradition, he received visionary instruction from the future Buddha Maitreya (*Maitreyanātha*), inspiring the foundational texts of Yogācāra ("Yoga Practice") philosophy.',
    lifeAndContextHi:
      'Asaṅga (जिन्हें Āryāsaṅga भी कहते हैं) प्राचीन Gandhāra के Puruṣapura (आज का पेशावर) में एक विद्वान ब्राह्मण परिवार में पैदा हुए और Mahāyāna Buddhism के सबसे प्रभावशाली दार्शनिक बने। वे मशहूर विचारक Vasubandhu के बड़े भाई थे—और Asaṅga ने ही उन्हें समझाकर Sarvāstivāda/Sautrāntika परंपरा से Mahāyāna Yogācāra की ओर मोड़ा था। शुरू में वे Mahīśāsaka परंपरा में पढ़े, पर बाद में गहरी साधना के लिए पहाड़ों पर चले गए। Buddhist मान्यता है कि उन्हें भविष्य के Buddha Maitreya (*Maitreyanātha*) से दिव्य मार्गदर्शन मिला, जिसकी प्रेरणा से Yogācāra दर्शन के मुख्य ग्रंथ लिखे गए।',
    majorWorks: [
      {
        title: 'Mahāyānasaṃgraha (Summary of the Great Vehicle)',
        yearOrEra: 'c. 4th Century CE',
        easySummary:
          'Asaṅga’s sharpest standalone philosophical synthesis of Yogācāra in ten concise chapters. It explains the *ālaya-vijñāna* (storehouse consciousness), the *trisvabhāva* (three natures of reality), the *bodhisattva* path, and how transforming our deepest cognitive habits leads to awakening.',
        easySummaryHi:
          'दस छोटे और सटीक chapters में लिखा गया यह ग्रंथ Yogācāra का सबसे निचोड़ रूप है। इसमें *ālaya-vijñāna*, *trisvabhāva* (सच्चाई के तीन रूप), *bodhisattva* के रास्ते और मन के गहरे बदलाव से जागृति पाने की प्रक्रिया को समझाया गया है।',
      },
      {
        title: 'Abhidharmasamuccaya (Compendium of Abhidharma)',
        yearOrEra: 'c. 4th Century CE',
        easySummary:
          'A crystal-clear manual cataloging mental factors (*caitasikas*), aggregates (*skandhas*), karma, and logical debate rules from a Mahāyāna perspective. It functioned for centuries as the classic psychology and philosophy textbook in Indian and Tibetan monastic universities like Nālandā.',
        easySummaryHi:
          'यह Mahāyāna नज़रिये से मन के तत्वों (*caitasikas*), *skandhas*, कर्म और बहस के नियमों की साफ सूची पेश करता है। सदियों तक यह Nālandā और तिब्बती मठ-विश्वविद्यालयों में psychology और philosophy की मुख्य textbook रहा।',
      },
      {
        title: 'Yogācārabhūmi-śāstra (Levels of Yogic Practice)',
        yearOrEra: 'c. 4th Century CE (compiled/traditionally attributed)',
        easySummary:
          'A massive encyclopedic treatise mapping seventeen stages (*bhūmis*) of mental training, ethics, meditation, and insight. While scholars note it likely grew across a community of editors, Asaṅga is traditionally credited with compiling and shaping it into a single coherent guide for seekers.',
        easySummaryHi:
          'यह एक बहुत बड़ा ग्रंथ है जो साधना, नैतिकता, ध्यान और समझ के सत्रह स्तरों (*bhūmis*) का नक्शा खींचता है। हालाँकि इतिहासकार मानते हैं कि इसे कई विद्वानों की टीम ने मिलकर बढ़ाया, फिर भी परंपरा में इसे संकलित करने का श्रेय Asaṅga को ही दिया जाता है।',
      },
    ],
    coreIdeas:
      'Think of your mind like a deep underground lake that stores every ripple, habit, and memory from your past as tiny planted seeds (*bīja*). Whenever you see a "friend," an "enemy," or a "desired object," those seeds sprout upward and color what you perceive, making the world look solidly split into "me inside" and "things outside." Asaṅga argues that our suffering comes from mistaking these mind-made labels (*Parikalpita*) for fixed, independent realities. Through careful meditative insight and ethical care, we don’t smash the mind into nothingness—we turn its deepest foundation around (*āśraya-parāvṛtti*), shifting from confused craving to clear, compassionate wisdom (*Pariniṣpanna*).',
    coreIdeasHi:
      'अपने मन को एक गहरी झील जैसा समझिए जिसकी तली में आपकी हर पुरानी आदत, याद और अनुभव छोटे-छोटे बीजों (*bīja*) की तरह छिपे हैं। जब आप किसी को "दोस्त," "दुश्मन," या "कीमती चीज़" देखते हैं, तो वही बीज ऊपर फूटकर आपके नज़रिये को रंग देते हैं, जिससे दुनिया "अंदर मैं" और "बाहर चीज़ें" में पक्की तरह बंटी दिखने लगती है। Asaṅga समझाते हैं कि सारा दुख इन्हीं मन से गढ़े गए labels (*Parikalpita*) को पक्की सच्चाई मान लेने से आता है। गहरी साधना और करुणा के ज़रिए हम मन को खत्म नहीं करते, बल्कि उसकी जड़ को पलट (*āśraya-parāvṛtti*) देते हैं ताकि भ्रम की जगह साफ और शांत ज्ञान (*Pariniṣpanna*) आ सके।',
    majorConcepts: [
      {
        term: 'Ālaya-vijñāna (Storehouse Consciousness)',
        plainMeaning:
          'Apart from the five senses and the busy thinking mind, Asaṅga proposes a quiet, subconscious layer where karmic impressions wait like dormant seeds in dark soil. When conditions ripen, those seeds sprout back into our everyday moods, perceptions, and actions.',
        deepSignificance:
          'The *ālaya-vijñāna* solved a major puzzle in early Buddhism: if there is no permanent soul (*anātman*), how does karma carry forward from one moment or lifetime to the next? By treating it as an ever-changing *stream* of causal potentials (*santāna*) rather than a fixed self, Asaṅga offered a remarkably sophisticated theory of unconscious cognition.',
        simpleHi:
          'हमारी पाँच इंद्रियों और रोज़ के सोचने वाले मन से भी नीचे, Asaṅga एक शांत subconscious परत की बात करते हैं जहाँ कर्म के असर सूखे बीजों (*bīja*) की तरह जमा रहते हैं। सही माहौल मिलने पर यही बीज हमारे अनुभव, पसंद-नापसंद और बर्ताव बनकर उभरते हैं। इससे पुराने बौद्ध दर्शन की एक बड़ी गुत्थी सुलझी: जब कोई पक्की आत्मा (*anātman*) नहीं है, तो कर्म आगे कैसे जाते हैं? जवाब था—एक बदलती हुई धारा के रूप में, न कि किसी अचल आत्मा के रूप में।',
      },
      {
        term: 'Trisvabhāva (The Three Natures)',
        plainMeaning:
          'Imagine seeing a coil of rope in dim light and panicking that it’s a snake. The *Imagined Nature* (*Parikalpita*) is the fake snake; the *Dependent Nature* (*Paratantra*) is the actual rope formed by twisted fibers and conditions; and the *Perfected Nature* (*Pariniṣpanna*) is realizing there never was a snake on that rope.',
        deepSignificance:
          'The *Trisvabhāva* framework bridges Yogācāra idealism with Madhyamaka emptiness (*Śūnyatā*). Rather than claiming nothing exists at all, Asaṅga carefully distinguishes between what is *dependently arisen* (mental flow) and what is *falsely superimposed* upon it (fixed subject–object duality).',
        simpleHi:
          'अंधेरे में पड़ी रस्सी को साँप समझकर डरने का example लीजिए। जो झूठा साँप दिखा, वह *Parikalpita* (Imagined Nature) है; जो रस्सी असल में रेशों और कारणों से बनी है, वह *Paratantra* (Dependent Nature) है; और यह समझ लेना कि रस्सी में साँप था ही नहीं, *Pariniṣpanna* (Perfected Nature) है। इससे Yogācāra ने Madhyamaka की *Śūnyatā* को बिना शून्यवाद में गिरे बहुत साफ तरीके से समझाया।',
      },
      {
        term: 'Vijñaptimātra (Representation-Only)',
        plainMeaning:
          'We never step outside our own awareness to inspect a world "raw" and untouched by perception. Every color, sound, or memory we ever encounter reaches us as a conscious representation (*vijñapti*).',
        deepSignificance:
          'In Asaṅga’s *Mahāyānasaṃgraha*, *Vijñaptimātra* is not mere solipsism ("only I exist"); it analyzes how shared karmic patterns produce an intersubjective world while undermining our attachment to external objects as inherently independent substances. Recognizing this loosens grasping (*upādāna*) and opens the path of liberation.',
        simpleHi:
          'हम कभी अपनी awareness से बाहर निकलकर दुनिया को "सीधे, बिना अनुभव किए" नहीं देख सकते। जो भी रंग, आवाज़ या याद हमें मिलती है, वह चेतना में बनी एक छवि या *vijñapti* के रूप में ही मिलती है। इसका मतलब यह नहीं कि "सिर्फ मैं हूँ और कोई नहीं"—बल्कि यह है कि हमारे साझा कर्म पैटर्न हमें यह दुनिया दिखाते हैं, और जब हम बाहरी चीज़ों को पक्का मानकर चिपकना छोड़ देते हैं तो असली शांति मिलती है।',
      },
      {
        term: 'Āśraya-parāvṛtti (Revolution of the Basis)',
        plainMeaning:
          'Think of upgrading a phone’s entire operating system instead of merely changing one app. *Āśraya-parāvṛtti* is a fundamental flipping of the mind’s deepest wiring from self-centered fear to open wisdom.',
        deepSignificance:
          'As the soteriological climax of Yogācāra, this transformation occurs when the defiled seeds inside the *ālaya-vijñāna* are replaced by pure seeds heard from the Dharma (*śrutavāsanā*). The very same mind-stream then expresses itself as non-dual wisdom (*jñāna*) and active *bodhisattva* compassion.',
        simpleHi:
          'जैसे मोबाइल का एक ऐप बदलने के बजाय पूरा operating system ही बदल दिया जाए, वैसे ही *Āśraya-parāvṛtti* हमारे मन की सबसे गहरी बुनियाद को पलट देना है। जब *ālaya-vijñāna* से स्वार्थ और डर के गंदे बीज हट जाते हैं और Dharma सुनने से आए शुद्ध बीज (*śrutavāsanā*) काम करने लगते हैं, तो वही मन *bodhisattva* की करुणा और साफ समझ (*jñāna*) से चमक उठता है।',
      },
    ],
    contributions:
      'Together with his brother Vasubandhu, Asaṅga founded the classical Yogācāra school, one of the two great pillars of Mahāyāna philosophy alongside Madhyamaka. His layered map of consciousness—anticipating ideas of the unconscious, cognitive framing, and habit formation—deeply shaped Indian logic (Dignāga and Dharmakīrti), Chinese Faxiang Buddhism (via Xuanzang), and Tibetan monastic education. His *bodhisattva* ethics also united sharp psychological insight with tireless social compassion.',
    contributionsHi:
      'अपने भाई Vasubandhu के साथ मिलकर Asaṅga ने classical Yogācāra परंपरा की नींव रखी, जो Madhyamaka के साथ Mahāyāna philosophy का दूसरा सबसे बड़ा स्तंभ बनी। मन की परतों का उनका नक्शा—जो आज की psychology के unconscious और habits के विचारों जैसा लगता है—आगे चलकर Dignāga, Dharmakīrti, चीनी विद्वान Xuanzang और तिब्बती मठों की शिक्षा का आधार बना। उनकी *bodhisattva* सोच ने गहरी समझ और करुणा को एक साथ जोड़ा।',
    trivia: [
      'Traditional biographies say Asaṅga meditated in a cave for twelve years trying to meet Maitreya; frustrated, he finally stepped outside, helped a wounded dog infested with maggots by gently removing them with his tongue so he wouldn’t hurt them—and the dog immediately revealed itself as Maitreya.',
      'In the 7th century, the famous Chinese pilgrim Xuanzang carried Asaṅga’s *Mahāyānasaṃgraha* and *Yogācārabhūmi-śāstra* across deserts to China, sparking a massive wave of translation and debate.',
      'Asaṅga famously converted his younger brother Vasubandhu—already a brilliant scholar of early Buddhism—by having a student recite a Mahāyāna sūtra outside Vasubandhu’s door; tradition says Vasubandhu later regretted mocking Mahāyāna so much that he wanted to cut off his own tongue, until Asaṅga told him to use that same tongue to write Mahāyāna texts instead.',
    ],
    triviaHi: [
      'कहानियों में आता है कि Asaṅga ने Maitreya के दर्शन के लिए बारह साल गुफा में तपस्या की। जब वे थककर बाहर निकले, तो उन्होंने एक घायल कुत्ते के घाव के कीड़ों को नुकसान न पहुँचे इसलिए प्यार से अपनी जीभ से हटाना शुरू किया—और तभी वह कुत्ता खुद Maitreya के रूप में प्रकट हो गया।',
      'सातवीं सदी में चीनी यात्री Xuanzang ने Asaṅga के *Mahāyānasaṃgraha* और *Yogācārabhūmi-śāstra* को रेगिस्तान पार करके चीन पहुँचाया, जिससे वहाँ बौद्ध दर्शन पर बड़ी चर्चाएँ शुरू हुईं।',
      'कहा जाता है कि जब छोटे भाई Vasubandhu ने महायान की समझ पाकर पछतावे में अपनी जीभ काटने की बात कही, तो Asaṅga ने उन्हें रोका और कहा कि "जिस जीभ से महायान की आलोचना की थी, अब उसी से इसकी तारीफ में ग्रंथ लिखो!"',
    ],
    memorableQuote: {
      text: 'The maturation consciousness is all-seeded, because it underlies every dharma, whether in the nature of perfumed or as perfumer.',
      source: 'Mahāyānasaṃgraha, Chapter 1 (Paramārtha / Lamotte translation tradition)',
    },
  },

  // =========================================================================
  // 3. EMPEROR AŚOKA (s1_p35)
  // =========================================================================
  {
    id: 's1_p35',
    semester: 1,
    name: 'Emperor Aśoka',
    era: 'c. 304–232 BCE (reigned c. 268–232 BCE)',
    region: 'Pāṭaliputra (Maurya Empire, Ancient India)',
    tradition: 'Indian',
    school: 'Buddhist Political Ethics & *Dhamma*',
    tagline: 'The fierce conqueror who laid down his sword after Kalinga and carved a philosophy of peace and tolerance into stone across an empire.',
    taglineHi: 'वे पराक्रमी सम्राट जिन्होंने Kalinga युद्ध के बाद तलवार छोड़कर पूरे साम्राज्य के पत्थरों पर शांति, करुणा और सब धर्मों के सम्मान का दर्शन खुदवा दिया।',
    relatedCourses: [
      { courseId: 'sem1_dse_5', code: 'DSE 5', title: 'Indian Knowledge System' },
    ],
    lifeAndContext:
      'Aśoka Maurya ruled nearly the entire Indian subcontinent from his capital at Pāṭaliputra (modern Patna) as the third emperor of the Maurya dynasty, grandson of Candragupta Maurya. Around 261 BCE, his brutal campaign to conquer Kalinga (modern Odisha) ended in devastating carnage—his own inscription records roughly 100,000 slain and 150,000 deported. Overwhelmed by remorse rather than victory, Aśoka embraced the Buddha’s teachings and transformed royal governance into a bold experiment in public ethics. Instead of keeping philosophy locked inside palaces or monasteries, he broadcast his moral charter (*Dhamma*) on giant rocks and polished sandstone pillars in local scripts so ordinary citizens could hear and reflect on it.',
    lifeAndContextHi:
      'Aśoka Maurya ने Pāṭaliputra (आज का पटना) से लगभग पूरे भारतीय उपमहाद्वीप पर शासन किया और वे मौर्य वंश के तीसरे सम्राट तथा Candragupta Maurya के पोते थे। लगभग 261 BCE में Kalinga (आज का ओडिशा) की खौफनाक लड़ाई में भारी तबाही हुई—उनके खुद के शिलालेख के अनुसार करीब 1,00,000 लोग मारे गए और 1,50,000 लोग बेघर या बंदी हुए। जीत का जश्न मनाने के बजाय Aśoka को गहरा पछतावा हुआ और उन्होंने बुद्ध के रास्ते को अपनाकर राजकाज को एक नैतिक प्रयोग बना दिया। दर्शन को सिर्फ महलों या मठों में बंद रखने के बजाय उन्होंने *Dhamma* के संदेश को आम लोगों की भाषा में बड़े पत्थरों और चमकदार खंभों पर खुदवा दिया।',
    majorWorks: [
      {
        title: 'Major Rock Edicts (I–XIV, especially XII & XIII)',
        yearOrEra: 'c. 257–256 BCE',
        easySummary:
          'Fourteen monumental proclamations inscribed from Afghanistan to Odisha and Karnataka. Rock Edict XIII famously expresses Aśoka’s heartbreak over the Kalinga War and renounces violent expansion, while Rock Edict XII defends respectful dialogue among all rival religious sects.',
        easySummaryHi:
          'अफगानिस्तान से लेकर ओडिशा और कर्नाटक तक खुदवाए गए ये चौदह मशहूर शिलालेख हैं। Rock Edict XIII में Kalinga युद्ध का गहरा दुख और हिंसा छोड़ने की घोषणा है, तो Rock Edict XII में सभी धर्मों और संप्रदायों के बीच एक-दूसरे के सम्मान की बात कही गई है।',
      },
      {
        title: 'Major Pillar Edicts (I–VII)',
        yearOrEra: 'c. 243–242 BCE',
        easySummary:
          'Carved on soaring, mirror-polished sandstone pillars, these late-reign edicts review Aśoka’s moral reforms in detail. They document protections for animals and forests, planting shade trees and digging wells along highways, and appointing *Dhamma-mahāmātras* (welfare officers).',
        easySummaryHi:
          'ऊँचे और शीशे जैसे चमकाए गए बलुआ पत्थर के खंभों पर खुदे इन अंतिम आदेशों में Aśoka अपने पूरे शासन के सुधारों का हिसाब देते हैं। इनमें जानवरों और जंगलों की रक्षा, सड़कों पर पेड़ लगवाने, कुएँ खुदवाने और *Dhamma-mahāmātras* की नियुक्ति की जानकारी मिलती है।',
      },
      {
        title: 'Separate Kalinga Edicts (I & II, Dhauli & Jaugada)',
        yearOrEra: 'c. 256 BCE',
        easySummary:
          'Addressed specifically to officials governing the recently conquered region of Kalinga, these edicts instruct administrators to treat citizens without cruelty, partiality, or anger. They contain Aśoka’s unforgettable principle of paternal care: "All men are my children."',
        easySummaryHi:
          'खास तौर पर जीते गए Kalinga क्षेत्र के अधिकारियों के लिए लिखे गए इन आदेशों में बिना गुस्से, पक्षपात या अत्याचार के इंसाफ करने का निर्देश दिया गया है। इसी में Aśoka की अमर लाइन है: "सारी प्रजा मेरी संतान है।"',
      },
    ],
    coreIdeas:
      'Most rulers measure greatness by how many kingdoms they crush; Aśoka flipped that metric upside down and asked how much suffering a state can reduce. His *Dhamma* is not a narrow sectarian creed forcing everyone to convert to Buddhism—it is a shared civic ethic built on non-violence (*ahiṃsā*), truthfulness, kindness to elders, servants, and animals, and deep self-restraint in speech. Real triumph, he taught, is *Dhammavijaya* (conquest by righteousness), where neighbors and citizens feel safe rather than terrified. Long before modern secular constitutions, Aśoka saw that genuine social harmony requires respecting rival traditions—because praising only your own sect while belittling others actually harms your own tradition too.',
    coreIdeasHi:
      'ज़्यादातर राजा अपनी महानता इस बात से नापते हैं कि उन्होंने कितने राज्य जीते, लेकिन Aśoka ने इस पैमाने को पलट दिया और पूछा कि राज्य कितने लोगों का दुख कम कर सकता है। उनका *Dhamma* कोई संकरा धार्मिक नियम नहीं था जो सबको बौद्ध बनने को मजबूर करे—बल्कि यह अहिंसा (*ahiṃsā*), सच बोलने, बड़ों और सेवकों के साथ नरमी, जानवरों पर दया और अपनी जुबान पर काबू रखने जैसा एक साझा civic ethic था। उन्होंने कहा कि असली जीत *Dhammavijaya* (धर्म या अच्छाई से जीतना) है, जहाँ लोग डरने के बजाय खुद को सुरक्षित महसूस करें। आधुनिक संविधानों से बहुत पहले Aśoka ने समझ लिया था कि जो इंसान सिर्फ अपने धर्म की तारीफ करता है और दूसरों को नीचा दिखाता है, वह असल में अपने ही धर्म को नुकसान पहुँचाता है।',
    majorConcepts: [
      {
        term: 'Dhamma (Universal Civic & Moral Law)',
        plainMeaning:
          'Instead of complex rituals or metaphysical dogma, Aśoka boiled *Dhamma* down to simple, doable virtues: little evil, much good, compassion, generosity, truthfulness, and purity. It was meant for Brahmins, Buddhists, Jains, Ājīvikas, householders, and officials alike.',
        deepSignificance:
          'By adapting the Buddhist term *Dharma* (Prākrit *Dhamma*) into a pluralistic public ethic, Aśoka pioneered an early model of moral statecraft that transcends sectarian borders while grounding politics in everyday virtue.',
        simpleHi:
          'कठिन पूजा-पाठ या बहस के बजाय Aśoka ने *Dhamma* को बहुत आसान कामों में समेटा: कम बुराई, ज़्यादा भलाई, दया, दान, सच्चाई और मन की सफाई। यह नियम सिर्फ बौद्धों के लिए नहीं, बल्कि ब्राह्मण, जैन, आजीवक और हर आम नागरिक के लिए था। इस तरह उन्होंने धर्म को एक सार्वजनिक नैतिक कानून बना दिया जो राजनीति को इंसानियत से जोड़ता था।',
      },
      {
        term: 'Dhammavijaya (Conquest by Righteousness)',
        plainMeaning:
          'In Rock Edict IV, Aśoka celebrates that the sound of the war drum (*bherīghoṣa*) has been replaced by the sound of righteousness (*dhammaghoṣa*). Winning hearts through justice and welfare outlasts winning land by force.',
        deepSignificance:
          'Set directly against the imperial *Arthaśāstra* ideal of *vijigīṣu* (the ambitious conqueror), *Dhammavijaya* represents one of the earliest recorded state-level shifts toward soft power, humanitarian diplomacy, and international peace missions.',
        simpleHi:
          'Rock Edict IV में Aśoka खुशी जताते हैं कि अब युद्ध के नगाड़े (*bherīghoṣa*) की जगह धर्म का घोष (*dhammaghoṣa*) गूंजता है। ताकत से ज़मीन कब्जा करने के बजाय इंसाफ और भलाई से लोगों का दिल जीतना ज़्यादा टिकाऊ है। *Arthaśāstra* की हमलावर विजय नीति के मुकाबले यह इतिहास में soft power और शांति-कूटनीति की सबसे शुरुआती मिसाल है।',
      },
      {
        term: 'Vaco-gupti & Religious Pluralism (Rock Edict XII)',
        plainMeaning:
          'Have you ever seen an argument explode because someone mocked another person’s beliefs? Aśoka calls for *vaco-gupti* (restraint in speech): honor other sects and learn their best teachings instead of tearing them down.',
        deepSignificance:
          'Rock Edict XII is widely admired by political philosophers as an ancient charter of toleration (*samavāya*—concord). Crucially, it argues for *active* listening rather than passive indifference, recognizing that shared moral growth (*sāravaḍhi*) flourishes in respectful pluralism.',
        simpleHi:
          'कई बार सिर्फ दूसरों के विश्वास का मज़ाक उड़ाने से बड़े झगड़े शुरू हो जाते हैं। Aśoka ने Rock Edict XII में *vaco-gupti* (अपनी भाषा पर संयम) की बात की—यानी दूसरे धर्मों का सम्मान करो और उनकी अच्छी बातें सुनो। वे सिर्फ चुपचाप बर्दाश्त करने की नहीं, बल्कि मेल-जोल (*samavāya*) और आपसी समझ के ज़रिए नैतिक तरक्की (*sāravaḍhi*) की वकालत करते हैं।',
      },
      {
        term: 'Rājadharma as Paternal Care & Ecological Duty',
        plainMeaning:
          'Aśoka compared a good ruler to a careful parent entrusting a child to a skilled nurse—always checking that the child is safe and happy. He even extended that care to rivers, forests, birds, and medicinal herbs.',
        deepSignificance:
          'In the Separate Kalinga Edicts and Pillar Edict V, state legitimacy rests on the holistic welfare (*lokahita*) of all sentient beings, not mere dynastic power. This integrates ancient Indian governance with one of history’s earliest documented animal-protection and environmental policies.',
        simpleHi:
          'Aśoka ने एक अच्छे राजा की तुलना उस माँ-बाप से की जो अपने बच्चे को किसी काबिल देखभाल करने वाले को सौंपकर लगातार उसकी खैरियत पूछते हैं। उन्होंने यह देखभाल इंसानों तक सीमित नहीं रखी, बल्कि जंगल, नदियाँ, पक्षी, जानवर और जड़ी-बूटियों के लिए भी कानून बनाए। इस तरह राज्य का मकसद सिर्फ सत्ता चलाना नहीं, बल्कि सब जीवों का भला (*lokahita*) करना बन गया।',
      },
    ],
    contributions:
      'Aśoka’s stone edicts turned ethical philosophy into living public law across South Asia and beyond, sending envoys of *Dhamma* as far as Hellenistic Egypt, Syria, Greece, and Sri Lanka. In modern India, his legacy was directly woven into the nation’s civic identity: the Lion Capital of Sarnath serves as the National Emblem of India, and the *Aśoka Chakra* spins at the center of the national flag. Philosophers from B. R. Ambedkar to Martha Nussbaum and Amartya Sen have cited Aśoka as a towering pioneer of secular toleration, public reason, and compassionate governance.',
    contributionsHi:
      'Aśoka के शिलालेखों ने नैतिक दर्शन को भारत और उसके बाहर आम कानून की शक्ल दी, और उनके शांति दूत मिस्र, सीरिया, यूनान और श्रीलंका तक पहुँचे। आज़ाद भारत में भी उनकी विरासत हमारे संविधान और राष्ट्रीय पहचान से जुड़ी है: सारनाथ का सिंह-स्तंभ भारत का राष्ट्रीय चिह्न है और तिरंगे के बीच में *Aśoka Chakra* है। B. R. Ambedkar से लेकर Martha Nussbaum और Amartya Sen तक कई बड़े विचारक उन्हें secular tolerance और दयालु शासन का अग्रदूत मानते हैं।',
    trivia: [
      'Aśoka’s edicts were written in Prākrit (in Brāhmī and Kharoṣṭhī scripts) as well as Greek and Aramaic in Kandahar, making him one of the earliest multilingual public communicators in history.',
      'For centuries, people forgot how to read the Brāhmī script on Aśoka’s pillars—until British scholar James Prinsep finally cracked the code in 1837, unlocking the emperor’s own forgotten voice.',
      'In Pillar Edict V, Aśoka listed specific animals and birds protected from slaughter—including bats, ants, squirrels, parrots, and fish on sacred calendar days—making it one of the world’s oldest surviving wildlife statutes.',
    ],
    triviaHi: [
      'Aśoka के लेख Prākrit (Brāhmī और Kharoṣṭhī लिपि) के अलावा कंधार में यूनानी और अरामी भाषाओं में भी खुदवाए गए थे—यानी वे इतिहास के सबसे शुरुआती multilingual public communicators में से थे।',
      'सदियों तक लोग इन खंभों पर लिखी Brāhmī लिपि को पढ़ना भूल चुके थे, जब तक 1837 में ब्रिटिश विद्वान James Prinsep ने इसे decode करके Aśoka की भूली हुई आवाज़ को वापस नहीं खोज निकाला।',
      'Pillar Edict V में Aśoka ने चमगादड़, चींटियों, गिलहरी, तोतों और खास दिनों पर मछलियों तक को मारने से रोकने की सूची बनाई थी—जो दुनिया के सबसे पुराने wildlife protection कानूनों में गिनी जाती है।',
    ],
    memorableQuote: {
      text: 'All men are my children. Just as I desire for my own children that they should be provided with all welfare and happiness in this world and the next, so do I desire the same for all men.',
      source: 'Separate Rock Edict I (Dhauli / Jaugada)',
    },
  },

  // =========================================================================
  // 4. BELL HOOKS (s1_p36)
  // =========================================================================
  {
    id: 's1_p36',
    semester: 1,
    name: 'bell hooks',
    era: '1952–2021 CE',
    region: 'Hopkinsville, Kentucky, USA',
    tradition: 'Western',
    school: 'Black Feminist Thought, Critical Pedagogy & Love Ethic',
    tagline: 'The fearless writer who showed how racism, sexism, and capitalism interlock—and why real education and love are acts of liberation.',
    taglineHi: 'वे बेबाक लेखिका जिन्होंने दिखाया कि नस्लभेद, लिंगभेद और पूंजीवाद एक-दूसरे से जुड़े हैं—और सच्ची पढ़ाई व प्यार आज़ादी के सबसे बड़े हथियार हैं।',
    relatedCourses: [
      { courseId: 'sem1_dse_6', code: 'DSE 6', title: 'Gender & Enquiry into Knowledge & Experience' },
      { courseId: 'sem2_dse_22', code: 'DSE 22', title: 'Social Stratification: Caste, Class, Race' },
      { courseId: 'sem4_dse_67', code: 'DSE 67', title: 'Discussing Cinema: Spectatorship, Representation and Identity' },
      { courseId: 'sem4_sbc_11', code: 'SBC 11', title: 'Teaching Methodologies in Philosophy' },
    ],
    lifeAndContext:
      'Born Gloria Jean Watkins in segregated Hopkinsville, Kentucky in 1952, bell hooks grew up in a working-class Black family where storytelling, poetry, and church community shaped her ear for plain, powerful language. She adopted the lowercase pen name "bell hooks" from her maternal great-grandmother, Bell Blair Hooks—deliberately avoiding capital letters so readers would focus on the *substance of her ideas* rather than her ego or celebrity. After earning degrees from Stanford, the University of Wisconsin, and UC Santa Cruz, she taught at institutions including Yale, Oberlin, City College of New York, and later Berea College in her home state of Kentucky. Across more than thirty books, she refused to write locked-away jargon, making feminist philosophy accessible to classrooms, living rooms, and grassroots movements.',
    lifeAndContextHi:
      '1952 में अमेरिका के Kentucky शहर में एक working-class Black परिवार में Gloria Jean Watkins के रूप में जन्मीं bell hooks ने बचपन से ही नस्लभेद और भेदभाव को करीब से देखा। उन्होंने अपना पेन-नेम अपनी परनानी Bell Blair Hooks के नाम पर छोटे अक्षरों (lowercase) में रखा—ताकि लोग उनके नाम या अहंकार पर नहीं, बल्कि उनके विचारों पर ध्यान दें। Stanford और UC Santa Cruz से पढ़ाई पूरी करके उन्होंने Yale, Oberlin और Berea College में पढ़ाया। तीस से ज़्यादा किताबों में उन्होंने मुश्किल academic भाषा से बचकर सीधी, दिल को छूने वाली शैली में नारीवादी दर्शन को आम लोगों, छात्रों और आंदोलनों तक पहुँचाया।',
    majorWorks: [
      {
        title: 'Ain’t I a Woman: Black Women and Feminism',
        yearOrEra: '1981',
        easySummary:
          'Started when hooks was just nineteen, this groundbreaking book challenged mainstream white feminism for ignoring the lived realities of Black women. It exposed how slavery, racism, and sexism worked together to double-marginalize Black women both in society and within protest movements.',
        easySummaryHi:
          'सिर्फ उन्नीस साल की उम्र में लिखना शुरू की गई इस किताब ने mainstream white feminism से सवाल किया कि वे Black women की परेशानियों को क्यों भूल जाते हैं। इसमें दिखाया गया कि गुलामी, नस्लभेद और sexism ने मिलकर समाज और आंदोलनों—दोनों में—Black महिलाओं को कैसे पीछे धकेला।',
      },
      {
        title: 'Teaching to Transgress: Education as the Practice of Freedom',
        yearOrEra: '1994',
        easySummary:
          'Drawing heavily on Paulo Freire and Buddhist monk Thich Nhat Hanh, hooks reimagines the classroom as a joyful, vulnerable community rather than a factory for memorizing facts. She argues teachers must bring their whole selves into teaching so students learn to question power and think freely.',
        easySummaryHi:
          'Paulo Freire और बौद्ध भिक्षु Thich Nhat Hanh से प्रेरणा लेकर hooks ने क्लासरूम को रट्टे मारने की मशीन के बजाय आज़ादी और संवाद की जगह के रूप में देखा। वे कहती हैं कि शिक्षकों और छात्रों को पूरी ईमानदारी व खुले दिमाग से कक्षा में जुड़ना चाहिए।',
      },
      {
        title: 'All About Love: New Visions',
        yearOrEra: '2000',
        easySummary:
          'Refusing to treat love as mere Hollywood romance, hooks defines love as a disciplined ethical practice combining care, trust, respect, commitment, and honesty. She argues that a culture obsessed with domination and cynicism can only heal by building a shared *love ethic*.',
        easySummaryHi:
          'प्यार को सिर्फ फिल्मी रोमांस मानने से इनकार करते हुए hooks इसे देखभाल, भरोसे, सम्मान, ज़िम्मेदारी और ईमानदारी के एक नैतिक अभ्यास के रूप में समझती हैं। उनका कहना है कि नफरत और दबदबे वाले समाज को बदलने के लिए हमें एक साझा *love ethic* बनाना होगा।',
      },
    ],
    coreIdeas:
      'Have you ever noticed that a book about "women’s issues" often accidentally assumes every woman is rich and white, or a speech about "workers" ignores race and gender? bell hooks insisted that oppression never arrives in neat, separate boxes—instead, racism, class exploitation, and patriarchy lock together into one single system she named *white supremacist capitalist patriarchy*. Rather than despairing over power, she turned everyday spaces—especially the classroom, cinema, and personal relationships—into sites of gentle rebellion. Through critical questioning (*the oppositional gaze*), honest teaching (*engaged pedagogy*), and a courageous commitment to love as justice, ordinary people can refuse domination and build more humane communities.',
    coreIdeasHi:
      'क्या आपने कभी नोटिस किया कि "महिलाओं के मुद्दों" पर बात करते हुए कई बार मान लिया जाता है कि सब महिलाएँ अमीर और एक ही बैकग्राउंड की हैं, या "मज़दूरों" की बहस में जाति-लिंग भुला दिया जाता है? bell hooks ने जोर देकर कहा कि अन्याय अलग-अलग डिब्बों में नहीं आता—नस्लभेद, वर्ग-शोषण और पितृसत्ता आपस में गुंथे रहते हैं, जिसे वे *white supremacist capitalist patriarchy* कहती हैं। लेकिन वे निराश होने के बजाय रोज़मर्रा की जगहों—क्लासरूम, सिनेमा और आपसी रिश्तों—को बदलाव के मैदान में बदल देती हैं। सवाल उठाने वाली नज़र (*the oppositional gaze*), आज़ादी देने वाली पढ़ाई (*engaged pedagogy*) और न्याय से जुड़े प्यार के ज़रिए आम लोग इस दबदबे को चुनौती दे सकते हैं।',
    majorConcepts: [
      {
        term: 'White Supremacist Capitalist Patriarchy',
        plainMeaning:
          'Instead of blaming just one villain (like "men" or "money"), hooks coined this memorable phrase to show how racial hierarchy, profit-driven greed, and male dominance reinforce one another like three braided ropes.',
        deepSignificance:
          'Predating and converging with Kimberlé Crenshaw’s *intersectionality*, this concept insists that dismantling any single form of oppression requires understanding the interlocking cultural, economic, and political structures that sustain all of them together.',
        simpleHi:
          'सिर्फ किसी एक चीज़ (जैसे सिर्फ "पुरुष" या सिर्फ "पैसा") को दोषी ठहराने के बजाय hooks ने यह नाम दिया ताकि दिखाया जा सके कि नस्ल का घमंड, मुनाफे वाला पूंजीवाद और पुरुष-प्रधानता एक रस्सी की तीन लड़ों की तरह जुड़े हैं। यह विचार *intersectionality* से मेल खाता है और समझाता है कि किसी एक भेदभाव को मिटाने के लिए बाकी सबको भी समझना ज़रूरी है।',
      },
      {
        term: 'Engaged Pedagogy',
        plainMeaning:
          'Think of the difference between a boring lecture where you copy notes in silence and a lively circle where everyone’s life experience counts. *Engaged pedagogy* treats students as active thinkers, not empty jars waiting to be filled.',
        deepSignificance:
          'Extending Paulo Freire’s critique of the "banking model" of education with feminist awareness of body, emotion, and power, hooks argues that genuine teaching demands teacher self-actualization and creates a democratic space capable of transgressing racial, class, and gender boundaries.',
        simpleHi:
          'एक बोरिंग लेक्चर जिसमें सब चुपचाप नोट्स उतारते हैं, और एक खुली चर्चा जिसमें हर किसी का अनुभव मायने रखता है—इन दोनों के फर्क को समझिए। Paulo Freire के विचारों को आगे बढ़ाते हुए *engaged pedagogy* छात्रों को खाली बर्तन नहीं, बल्कि सोचने वाले इंसान मानती है। इसमें टीचर और छात्र दोनों मिलकर सीखते हैं और समाज की दीवारों को तोड़ने का साहस पाते हैं।',
      },
      {
        term: 'The Oppositional Gaze',
        plainMeaning:
          'When movies or ads portray your community only as stereotypes or sidekicks, you don’t have to swallow those images passively. *The oppositional gaze* is looking back critically—asking "Who made this, and why are we shown this way?"',
        deepSignificance:
          'Introduced in *Black Looks: Race and Representation* (1992), this concept reshaped film theory and cultural studies by countering Laura Mulvey’s white-centered theory of the "male gaze." It treats critical spectatorship as a form of agency, resistance, and pleasure for marginalized viewers.',
        simpleHi:
          'जब फिल्में या विज्ञापन आपके समाज को हमेशा एक ही घिसी-पिटी छवि या छोटे किरदार में दिखाते हैं, तो उसे चुपचाप मानने की ज़रूरत नहीं। *The oppositional gaze* वह तेज़ और सवालिया नज़र है जो पूछती है—"यह छवि किसने बनाई और हमें ऐसे क्यों दिखाया गया?" Cinema और cultural studies में इस विचार ने दर्शकों को एक ताकतवर आलोचक के रूप में देखा।',
      },
      {
        term: 'Love Ethic',
        plainMeaning:
          'For hooks, saying "I love you" means little if you still control, lie to, or disrespect someone. Inspired by M. Scott Peck and Erich Fromm, she defines love as an *action* built from care, trust, respect, and responsibility—never abuse.',
        deepSignificance:
          'By moving love out of private sentimentality into political philosophy, hooks connects personal ethics to social justice. Domination and genuine love cannot coexist; practicing a public love ethic is essential to healing communities scarred by inequality.',
        simpleHi:
          'hooks के लिए सिर्फ "I love you" कह देने का कोई मतलब नहीं अगर सामने वाले का सम्मान न हो या उस पर हावी होने की कोशिश हो। उनके अनुसार प्यार एक *action* है—जिसमें देखभाल, भरोसा, सम्मान, ईमानदारी और ज़िम्मेदारी शामिल होती है। उन्होंने प्यार को निजी भावना से निकालकर समाज और राजनीति से जोड़ा और कहा कि जहाँ दबदबा होगा, वहाँ सच्चा प्यार नहीं टिक सकता।',
      },
    ],
    contributions:
      'bell hooks reshaped feminist theory, philosophy of education, race studies, and film criticism by insisting that high theory must always stay accountable to everyday life and marginalized voices. Her accessible essays bridged the gap between university seminars and public activism, inspiring generations of educators, artists, and community organizers worldwide. Through her tireless defense of dialogue, critical media literacy, and love as a political force, she left an enduring blueprint for how philosophy can heal as well as critique.',
    contributionsHi:
      'bell hooks ने feminist theory, शिक्षा के दर्शन, race studies और film criticism—चारों की दिशा बदल दी, क्योंकि उन्होंने ज़ोर दिया कि गहरी theory हमेशा आम ज़िंदगी से जुड़ी होनी चाहिए। उनकी साफ-सुथरी लिखाई ने यूनिवर्सिटी की क्लासों और ज़मीनी आंदोलनों के बीच पुल बनाया और दुनिया भर के शिक्षकों व कलाकारों को प्रेरित किया। संवाद, मीडिया की समझ और न्याय से जुड़े प्यार की उनकी वकालत आज भी philosophy को ज़्यादा मानवीय बनाती है।',
    trivia: [
      'bell hooks once explained that she used lowercase letters for her name so people would ask about her *ideas* instead of treating her identity like a brand—a quiet act of philosophical humility.',
      'In 2014, she founded the bell hooks Institute at Berea College in Kentucky, donating her archives and personal art collection to support Appalachian, Black, and feminist scholarship in her home state.',
      'Her critique of the term "feminism" led her to famously define it in one crisp sentence in *Feminism Is for Everybody* (2000): "Feminism is a movement to end sexism, sexist exploitation, and oppression."',
    ],
    triviaHi: [
      'bell hooks ने अपना नाम छोटे अक्षरों में इसलिए लिखा ताकि लोग उनकी पहचान को ब्रांड बनाने के बजाय उनके *विचारों* पर बात करें।',
      '2014 में उन्होंने अपने ही राज्य Kentucky के Berea College में bell hooks Institute की स्थापना की और अपने निजी कागज़ात व कला संग्रह वहाँ दान कर दिए।',
      'अपनी किताब *Feminism Is for Everybody* (2000) में उन्होंने नारीवाद को एक ही सीधी लाइन में समझाया: "Feminism लिंगभेद, लिंग-आधारित शोषण और अत्याचार को खत्म करने का आंदोलन है।"',
    ],
    memorableQuote: {
      text: 'The classroom remains the most radical space of possibility in the academy.',
      source: 'Teaching to Transgress: Education as the Practice of Freedom (1994)',
    },
  },

  // =========================================================================
  // 5. MARTHA C. NUSSBAUM (s1_p37)
  // =========================================================================
  {
    id: 's1_p37',
    semester: 1,
    name: 'Martha C. Nussbaum',
    era: 'b. 1947 CE',
    region: 'New York / Chicago, USA',
    tradition: 'Western',
    school: 'Neo-Aristotelian Ethics, Capabilities Approach & Liberalism',
    tagline: 'The philosopher-classicist who asks not just how rich a nation is, but what every human being is truly able to do and become.',
    taglineHi: 'वे विद्वान दार्शनिक जो सिर्फ यह नहीं पूछतीं कि कोई देश कितना अमीर है, बल्कि यह कि उसका हर नागरिक असल में क्या कर और बन सकता है।',
    relatedCourses: [
      { courseId: 'sem1_dse_6', code: 'DSE 6', title: 'Gender & Enquiry into Knowledge & Experience' },
      { courseId: 'sem2_dse_8', code: 'DSE 8', title: 'Philosophizing Gender' },
    ],
    lifeAndContext:
      'Born in New York City in 1947, Martha Craven Nussbaum initially studied theater and classics before turning to ancient Greek philosophy at Harvard University. After teaching at Harvard and Brown, she became the Ernst Freund Distinguished Service Professor of Law and Ethics at the University of Chicago, where her work spans philosophy, law, classics, and gender studies. Collaborating closely with Indian economist-philosopher Amartya Sen, she traveled frequently to India and interviewed women in Gujarat and Kerala to build a grounded theory of justice. In 2016, she received the prestigious Kyoto Prize in Arts and Philosophy for her vast contributions to global ethics and human flourishing.',
    lifeAndContextHi:
      '1947 में New York City में जन्मीं Martha Craven Nussbaum ने पहले theater और प्राचीन साहित्य की पढ़ाई की, फिर Harvard University में Greek philosophy में नाम कमाया। आज वे University of Chicago में कानून और ethics की प्रमुख प्रोफेसर हैं। भारतीय अर्थशास्त्री-दार्शनिक Amartya Sen के साथ काम करते हुए वे कई बार भारत आईं और गुजरात व केरल की महिलाओं से मिलकर इंसाफ का असली मतलब समझा। 2016 में उन्हें विश्व दर्शन और नैतिकता में योगदान के लिए मशहूर Kyoto Prize से सम्मानित किया गया।',
    majorWorks: [
      {
        title: 'The Fragility of Goodness: Luck and Ethics in Greek Tragedy and Philosophy',
        yearOrEra: '1986',
        easySummary:
          'Through dazzling readings of Sophocles, Plato, and Aristotle, Nussbaum argues that a truly rich human life leaves itself open to love, friendship, and vulnerability—things outside our total control. Trying to make life 100% bulletproof actually drains it of human warmth.',
        easySummaryHi:
          'Sophocles, Plato और Aristotle के सहारे Nussbaum बताती हैं कि एक अच्छी और भरी-पूरी ज़िंदगी प्यार, दोस्ती और कमज़ोरी (vulnerability) को गले लगाती है—जो पूरी तरह हमारे कंट्रोल में नहीं होतीं। ज़िंदगी को 100% सुरक्षित बनाने की ज़िद उसे बेरंग कर देती है।',
      },
      {
        title: 'Women and Human Development: The Capabilities Approach',
        yearOrEra: '2000',
        easySummary:
          'Drawing heavily on real women’s stories in India—including grassroots worker Vasanti in Ahmedabad—Nussbaum introduces her famous list of ten Central Human Capabilities. She argues that justice requires governments to secure the real freedom for every citizen, especially women, to live with dignity.',
        easySummaryHi:
          'भारत की महिलाओं—खासकर अहमदाबाद की Vasanti—की असली कहानियों के सहारे Nussbaum अपने मशहूर दस Central Human Capabilities पेश करती हैं। वे कहती हैं कि सच्चा इंसाफ तब है जब सरकार हर इंसान, खासकर महिलाओं को सम्मान से जीने के असली मौके दे।',
      },
      {
        title: 'Upheavals of Thought: The Intelligence of Emotions',
        yearOrEra: '2001',
        easySummary:
          'Challenging the old stereotype that reason is cool and emotions are dumb impulses, Nussbaum defends a neo-Stoic theory showing that emotions like grief, love, and compassion are smart value judgments. They reveal what we deeply care about and why justice needs civic compassion.',
        easySummaryHi:
          'इस पुरानी सोच को तोड़ते हुए कि तर्क ठंडा होता है और भावनाएँ बेवकूफाना, Nussbaum दिखाती हैं कि दुख, प्यार और करुणा असल में समझदार value judgments हैं। वे बताती हैं कि हमें कौन-सी चीज़ें सच में प्यारी हैं और इंसाफ के लिए दया क्यों ज़रूरी है।',
      },
    ],
    coreIdeas:
      'Suppose a country’s GDP doubles, yet millions of girls still cannot safely walk to school, read, or choose whom to marry—is that nation truly "developed"? Nussbaum’s *Capabilities Approach* shifts the measure of justice from abstract wealth to real human freedoms: what can each person *actually do and be*? Deeply rooted in Aristotle’s idea of flourishing (*eudaimonia*) and sharpened by feminist encounters in India, she also warns against *adaptive preferences*—the way people raised under unfair conditions sometimes learn to stop wanting freedom just to survive. Finally, she rescues emotions from dismissal, showing that compassion, grief, and wonder carry vital moral intelligence essential to a caring democracy.',
    coreIdeasHi:
      'मान लीजिए किसी देश की GDP दोगुनी हो जाए, फिर भी लाखों लड़कियाँ सुरक्षित स्कूल न जा सकें, पढ़ न सकें या अपनी मर्ज़ी से शादी न कर सकें—क्या वह देश सच में "विकसित" है? Nussbaum की *Capabilities Approach* विकास का पैमाना पैसों से हटाकर असली आज़ादी पर लाती है: हर इंसान असल में क्या *कर और बन सकता है*? वे *adaptive preferences* से भी सावधान करती हैं—यानी जब लंबे समय तक अन्याय सहने वाले लोग दुख से बचने के लिए बेहतर ज़िंदगी की इच्छा ही छोड़ देते हैं। साथ ही, वे भावनाओं को कमज़ोरी नहीं बल्कि समझदारी मानकर बताती हैं कि एक अच्छे लोकतंत्र को करुणा और संवेदनशीलता की ज़रूरत होती है।',
    majorConcepts: [
      {
        term: 'Central Human Capabilities',
        plainMeaning:
          'Think of ten basic ingredients of a dignified life—including Life, Bodily Health, Bodily Integrity, Senses/Imagination/Thought, Emotions, Practical Reason, Affiliation, Other Species, Play, and Control over One’s Environment. A just society guarantees every person a fair threshold of all ten.',
        deepSignificance:
          'Unlike Amartya Sen, who deliberately avoids fixing a universal list, Nussbaum proposes an open-ended, cross-cultural threshold list meant to anchor constitutional rights globally. Crucially, capabilities protect *real opportunities* rather than forcing uniform outcomes, respecting individual choice.',
        simpleHi:
          'सम्मानजनक ज़िंदगी की दस बुनियादी ज़रूरतें समझिए—जीवन, सेहत, शरीर की सुरक्षा, सोच-कल्पना व पढ़ाई, भावनाएँ, खुद के फैसले लेने की समझ (*Practical Reason*), समाज से जुड़ाव (*Affiliation*), प्रकृति/जीवों का साथ, खेल, और अपने माहौल पर अधिकार। Amartya Sen से थोड़ा अलग, Nussbaum एक साझा लिस्ट देती हैं ताकि दुनिया भर के संविधान हर नागरिक को कम से कम ये असली मौके दे सकें।',
      },
      {
        term: 'Adaptive Preferences',
        plainMeaning:
          'Just like Aesop’s fox who calls unreachable grapes "sour," a person denied education or equal pay for years may quietly say, "I never really wanted those rights anyway." Her desire shrunk to fit her cage.',
        deepSignificance:
          'Nussbaum uses *adaptive preferences* to critique pure preference-based utilitarianism and market metrics: simply asking oppressed people whether they feel "satisfied" can disguise structural injustice. True justice restores conditions where informed, dignified aspirations can grow.',
        simpleHi:
          'जैसे कहानी की लोमड़ी हाथ न आने वाले अंगूरों को "खट्टे" कह देती है, वैसे ही सालों तक हक और पढ़ाई से वंचित लोग खुद को समझा लेते हैं कि "मुझे ये अधिकार वैसे भी नहीं चाहिए थे।" Nussbaum दिखाती हैं कि इसीलिए सिर्फ यह पूछ लेना कि "क्या तुम खुश हो?" अन्याय को छुपा सकता है। असली इंसाफ वह है जो आज़ादी से सपने देखने का माहौल बनाए।',
      },
      {
        term: 'Cognitive-Evaluative Theory of Emotions',
        plainMeaning:
          'Grief over losing a loved one isn’t just a headache or a random wave of hormones—it is your mind deeply recognizing that someone hugely precious is gone. Fear, anger, and compassion all carry real beliefs about value.',
        deepSignificance:
          'Adapting ancient Stoic psychology (*eudaimonistic judgments*) while rejecting the Stoic goal of eliminating emotion altogether, Nussbaum argues emotions are appraisals of things outside our control that matter to our flourishing. This makes literature, art, and empathy indispensable tools in legal and moral reasoning.',
        simpleHi:
          'किसी अपने को खोने का दुख सिर्फ शरीर में होने वाली हलचल नहीं है—वह इस बात की गहरी समझ है कि हमारी ज़िंदगी का कोई बहुत कीमती हिस्सा चला गया। डर, गुस्सा और करुणा भी ऐसे ही value judgments हैं जो बताते हैं कि हमारे लिए क्या महत्वपूर्ण है। इसीलिए Nussbaum कहती हैं कि साहित्य, कला और सहानुभूति अच्छे कानून और नैतिक फैसलों में बहुत काम आते हैं।',
      },
      {
        term: 'Moral Luck & Fragility of Goodness',
        plainMeaning:
          'You can be deeply honest and kind, yet a sudden war, betrayal, or illness can shatter your plans. Being good doesn’t make a human life immune to tragedy.',
        deepSignificance:
          'Drawing on Aristotle against Plato and Kant’s pursuit of self-sufficient moral invulnerability, Nussbaum highlights that relational virtues—like friendship, love, and political citizenship—are inherently vulnerable to external fortune (*tuchē*). A realistic ethics learns to nurture care inside fragility rather than fleeing it.',
        simpleHi:
          'आप कितने भी ईमानदार और अच्छे हों, अचानक आई बीमारी, युद्ध या धोखा आपकी ज़िंदगी हिला सकता है। Plato और Kant के उलट (जो नैतिक अच्छाई को बाहरी दुनिया से पूरी तरह सुरक्षित रखना चाहते थे), Nussbaum Aristotle के साथ दिखाती हैं कि दोस्ती, प्यार और अच्छे समाज जैसे गुण बाहर के हालात (*tuchē*) से जुड़े होने के कारण थोड़े नाज़ुक रहते हैं—और यही नाज़ुकपन हमें असली इंसान बनाता है।',
      },
    ],
    contributions:
      'Martha Nussbaum revitalized ancient Greek ethics for modern public life, reshaped global development policy through her Capabilities Approach, and sparked a renaissance in the philosophy of emotions. Her collaborations with Amartya Sen helped shift international institutions—including the United Nations’ Human Development Reports—away from judging nations solely by GDP. She has also expanded justice debates beyond able-bodied humans to include persons with disabilities, non-human animals, and cross-border global obligations.',
    contributionsHi:
      'Martha Nussbaum ने प्राचीन यूनानी ethics को आधुनिक दुनिया से जोड़ा, अपनी Capabilities Approach से global development की सोच बदली और भावनाओं के दर्शन को नया जीवन दिया। Amartya Sen के साथ उनके काम ने UN के Human Development Reports को सिर्फ GDP से आगे बढ़कर इंसान की असली खुशहाली देखने के लिए प्रेरित किया। उन्होंने दिव्यांगजनों, जानवरों और दुनिया भर के देशों की साझी ज़िम्मेदारी को भी इंसाफ की बहस में जगह दी।',
    trivia: [
      'Before choosing philosophy, Nussbaum worked briefly as a professional actress in theater—a background reflected in her vivid, dramatic readings of Greek tragedies.',
      'Her book *Women and Human Development* (2000) opens with the life story of Vasanti, a member of SEWA (Self-Employed Women’s Association) in Ahmedabad, Gujarat, illustrating the concrete power of economic independence.',
      'When asked about the classic dispute over whether India or Greece invented key philosophies, she has frequently celebrated Indian thinkers like Rabindranath Tagore and Emperor Aśoka for pioneering cosmopolitan compassion and pluralism.',
    ],
    triviaHi: [
      'Philosophy चुनने से पहले Nussbaum ने कुछ समय तक theater में पेशेवर actress के रूप में काम किया था—जिसकी झलक उनकी यूनानी नाटकों की शानदार व्याख्याओं में दिखती है।',
      'उनकी किताब *Women and Human Development* (2000) गुजरात के अहमदाबाद की SEWA सदस्य Vasanti की असली कहानी से शुरू होती है, ताकि आर्थिक आज़ादी की ताकत साफ समझ आ सके।',
      'उन्होंने कई बार Rabindranath Tagore और सम्राट Aśoka की खुलकर तारीफ की है और उन्हें करुणा व धार्मिक मेल-जोल के बड़े विचारक बताया है।',
    ],
    memorableQuote: {
      text: 'Emotions are appraisals or value judgments, which ascribe to things and persons outside the person’s own control great importance for that person’s own flourishing.',
      source: 'Upheavals of Thought: The Intelligence of Emotions (2001)',
    },
  },

  // =========================================================================
  // 6. KRISTIE DOTSON (s1_p38)
  // =========================================================================
  {
    id: 's1_p38',
    semester: 1,
    name: 'Kristie Dotson',
    era: 'Contemporary (21st Century CE)',
    region: 'USA (Michigan State University / University of Michigan)',
    tradition: 'Western',
    school: 'Black Feminist Epistemology & Social Epistemology',
    tagline: 'The sharp contemporary epistemologist who mapped the hidden ways marginalized speakers get silenced—or forced to shrink their own truth.',
    taglineHi: 'आधुनिक काल की वे तेज़ दार्शनिक जिन्होंने दिखाया कि कैसे कुछ लोगों की बात अनसुनी कर दी जाती है—या उन्हें अपनी ही सच्चाई को छोटा करके बोलना पड़ता है।',
    relatedCourses: [
      { courseId: 'sem1_dse_6', code: 'DSE 6', title: 'Gender & Enquiry into Knowledge & Experience' },
    ],
    lifeAndContext:
      'Kristie Dotson is a leading contemporary American philosopher specializing in Black feminist thought, social epistemology, and philosophy of race. She built her distinguished career teaching at Michigan State University before joining the University of Michigan as a professor of philosophy and Afroamerican and African Studies. Deeply influenced by Black feminist thinkers such as Patricia Hill Collins, bell hooks, and Audre Lorde, Dotson asks tough, practical questions about *who gets counted as a knower* inside both everyday conversations and elite academic institutions. Her essays are now staple readings in epistemology, gender studies, and ethics courses across the world.',
    lifeAndContextHi:
      'Kristie Dotson एक प्रमुख आधुनिक अमेरिकी दार्शनिक हैं जो Black feminist thought, social epistemology और philosophy of race के क्षेत्र में काम करती हैं। उन्होंने Michigan State University में लंबा समय पढ़ाने के बाद University of Michigan में दर्शन और Afroamerican/African Studies के प्रोफेसर के रूप में काम संभाला। Patricia Hill Collins, bell hooks और Audre Lorde जैसे विचारकों से प्रेरित होकर Dotson यह तीखा सवाल पूछती हैं कि रोज़ की बातचीत और यूनिवर्सिटी—दोनों जगह—आखिर *किसकी बात को सच्चा ज्ञान माना जाता है*। उनके लेख आज दुनिया भर के epistemology और gender studies के कोर्स में पढ़ाए जाते हैं।',
    majorWorks: [
      {
        title: '“Tracking Epistemic Violence, Tracking Practices of Silencing” (Hypatia)',
        yearOrEra: '2011',
        easySummary:
          'This landmark article unpacks how testimony fails when listeners refuse to acknowledge a speaker’s credibility. Dotson introduces two now-classic concepts: *testimonial quieting* (being dismissed as not a real knower) and *testimonial smothering* (editing your own truth to stay safe or be understood).',
        easySummaryHi:
          'इस मशहूर लेख में Dotson समझाती हैं कि जब सुनने वाले किसी बोलने वाले की समझ पर भरोसा नहीं करते तो सच्चाई कैसे दब जाती है। इसमें उन्होंने दो बड़े विचार दिए: *testimonial quieting* (सुनकर भी अनसुना कर देना) और *testimonial smothering* (डर या नासमझी के कारण खुद ही अपनी बात को काट-छांट देना)।',
      },
      {
        title: '“A Cautionary Tale: On Limiting Epistemic Oppression” (Frontiers)',
        yearOrEra: '2012',
        easySummary:
          'Building directly on Miranda Fricker’s theory of epistemic injustice, Dotson warns that even well-meaning theories can miss deeper layers of exclusion. She introduces *contributory injustice*, where dominant groups cling to biased shared vocabularies even when marginalized alternatives already exist.',
        easySummaryHi:
          'Miranda Fricker की epistemic injustice theory को आगे बढ़ाते हुए Dotson आगाह करती हैं कि कई बार अन्याय सिर्फ जानकारी की कमी से नहीं होता। वे *contributory injustice* बताती हैं—जहाँ ताकतवर लोग अपने पुराने पक्षपाती शब्दों से चिपके रहते हैं, भले ही बेहतर शब्द पहले से मौजूद हों।',
      },
      {
        title: '“Conceptualizing Epistemic Oppression” (Social Epistemology)',
        yearOrEra: '2014',
        easySummary:
          'A crisp, rigorous map of three orders of epistemic oppression, showing why some exclusions are easy to fix (better data or fairer listening) while the deepest kind (*third-order*) is baked directly into an entire field’s rules about what counts as "real knowledge."',
        easySummaryHi:
          'इसमें वे epistemic oppression के तीन स्तरों का साफ नक्शा खींचती हैं—कि कैसे कुछ कमियाँ थोड़ा ध्यान देने से ठीक हो जाती हैं, जबकि सबसे गहरी समस्या (*third-order*) इस बात के नियमों में ही छिपी होती है कि "असली ज्ञान" किसे माना जाए।',
      },
    ],
    coreIdeas:
      'Have you ever started to explain an unfair experience at work or school, paused halfway, and watered it down because you could tell the listener wasn’t ready—or willing—to get it? Dotson shows that this quiet shrinkage is not shyness; it is a systemic failure of knowledge she calls *epistemic violence*. While classic epistemology asks abstractly how an individual knows "that tree is green," Dotson shows that real knowledge happens between *speakers and audiences*, shaped by power, stereotypes, and shared resources. Her work urges listeners, scholars, and institutions to examine not just individual bias, but the very habits and conceptual toolkits that decide whose voices survive and whose vanish.',
    coreIdeasHi:
      'क्या आपके साथ कभी ऐसा हुआ है कि आपने किसी अन्याय की बात बतानी शुरू की, पर सामने वाले का चेहरा देखकर आधी बात निगल गए या उसे हल्का करके बोला क्योंकि आपको लगा वह समझेगा ही नहीं? Dotson कहती हैं कि यह शर्म नहीं, बल्कि एक बड़ी व्यवस्था की कमी है जिसे वे *epistemic violence* कहती हैं। पुरानी epistemology सिर्फ यह पूछती है कि "मैं कैसे जानता हूँ कि यह पेड़ हरा है," जबकि Dotson दिखाती हैं कि असली ज्ञान *बोलने वाले और सुनने वाले के रिश्ते* में बनता है। वे हमें अपने ही नज़रिये और नियमों को जांचने को कहती हैं ताकि किसी की आवाज़ दबकर गायब न हो।',
    majorConcepts: [
      {
        term: 'Testimonial Quieting',
        plainMeaning:
          'Imagine a knowledgeable woman giving expert advice at a meeting, yet everyone nods politely and waits for a man to repeat the exact same point before taking it seriously. Because stereotypes undercut her credibility, her testimony fails to land.',
        deepSignificance:
          'Drawing on Patricia Hill Collins’s account of "controlling images," *testimonial quieting* describes an audience’s failure to identify a speaker as a genuine *knower* (*reciprocity failure*). It operates structurally—even without overt shouting or deliberate malice.',
        simpleHi:
          'सोचिए एक मीटिंग में कोई काबिल महिला सही सलाह देती है, पर सब चुपचाप सिर हिलाते हैं और जब तक वही बात कोई पुरुष न दोहरा दे तब तक उसे गंभीरता से नहीं लिया जाता। पुराने stereotypes की वजह से सुनने वाले उसे असली *knower* मानते ही नहीं। इसे *testimonial quieting* कहते हैं—जहाँ बिना चिल्लाए ही किसी की बात को बेअसर कर दिया जाता है।',
      },
      {
        term: 'Testimonial Smothering',
        plainMeaning:
          'When you know your audience will twist your words or treat your pain as an excuse to stereotype your whole community, you cut your own story short. It’s a forced self-editing just to survive the conversation.',
        deepSignificance:
          'Dotson identifies three conditions for *testimonial smothering*: (1) the content is risky or unsafe, (2) the audience shows testimonial incompetence, and (3) that incompetence stems from *pernicious ignorance*—reliable, harmful blind spots that leave marginalized speakers unfairly burdened with protecting themselves.',
        simpleHi:
          'जब आपको पहले से पता हो कि सामने वाला आपकी बात का गलत मतलब निकालेगा या पूरे समाज को बदनाम करेगा, तो आप खुद ही अपनी बात को काट-छांट कर बोलने लगते हैं। Dotson इसे *testimonial smothering* कहती हैं: यह खुशी से की गई चुप्पी नहीं, बल्कि सुनने वाले की हानिकारक नासमझी (*pernicious ignorance*) से बचने की मजबूरी है।',
      },
      {
        term: 'Contributory Injustice',
        plainMeaning:
          'Suppose a workplace refuses to learn the term "microaggression" or "workplace harassment," even though employees already have clear words for it. Calling someone "oversensitive" instead keeps the old unfair toolkit in power.',
        deepSignificance:
          'Refining Miranda Fricker’s *hermeneutical injustice* (which assumes a society simply *lacks* the right concept), Dotson argues that marginalized communities often *already possess* sharp conceptual tools—it is the willful ignorance of dominant groups that blocks those tools from entering shared understanding.',
        simpleHi:
          'मान लीजिए किसी दफ्तर में "harassment" या "microaggression" जैसे साफ शब्द पहले से मौजूद हैं, फिर भी बॉस उन्हें मानने से इनकार करके कर्मचारी को "ज़्यादा संवेदनशील" कह देते हैं। Miranda Fricker की *hermeneutical injustice* से आगे बढ़कर Dotson बताती हैं कि यहाँ शब्द की कमी नहीं होती, बल्कि ताकतवर समूह जानबूझकर उन सही शब्दों को अनदेखा (*willful hermeneutical ignorance*) कर देता है।',
      },
      {
        term: 'Third-Order Epistemic Oppression',
        plainMeaning:
          'First-order fixes add fairer chairs to the table; second-order fixes add new words to the menu. Third-order oppression is realizing the *entire room’s rulebook* rejects certain ways of knowing before anyone even sits down.',
        deepSignificance:
          'In her 2014 paper, Dotson defines *third-order* oppression as irreducible epistemological exclusion caused by the sheer *resilience* of dominant conceptual systems—for example, when academic philosophy quietly treats certain non-Western or lived-experience methods as "not really philosophy." Fixing it requires radical epistemic openness, not minor tweaks.',
        simpleHi:
          'पहले स्तर पर सुधार का मतलब है मेज़ पर और कुर्सियाँ लगाना; दूसरे स्तर पर नए शब्द जोड़ना। पर *third-order epistemic oppression* तब होता है जब *पूरे कमरे की नियमावली* ही कुछ खास अनुभवों या परंपराओं को "असली ज्ञान" मानने से मना कर देती है—जैसे कई बार non-Western दर्शन को "असली philosophy" न कहना। इसे ठीक करने के लिए जड़ से खुला नज़रिया चाहिए।',
      },
    ],
    contributions:
      'Kristie Dotson revolutionized contemporary social epistemology by placing Black feminist insight at the center of debates over testimony, ignorance, and justice. Her distinctions between *quieting*, *smothering*, *contributory injustice*, and *three orders of oppression* now serve as indispensable analytical tools across philosophy, law, medicine, and education. By exposing how whole academic disciplines police the borders of "real philosophy," she has pushed the field toward deeper honesty and intellectual pluralism.',
    contributionsHi:
      'Kristie Dotson ने Black feminist सोच को आधुनिक social epistemology के केंद्र में लाकर इस विषय का रूप बदल दिया। *Quieting*, *smothering*, *contributory injustice* और *तीन स्तरों के oppression* वाले उनके विचार आज philosophy, कानून, मेडिकल और शिक्षा—हर जगह इस्तेमाल होते हैं। उन्होंने यूनिवर्सिटी के दायरों से यह कड़ा सवाल पूछा कि हम किस आधार पर तय करते हैं कि "असली दर्शन" क्या है।',
    trivia: [
      'Dotson’s 2011 *Hypatia* essay *"Tracking Epistemic Violence, Tracking Practices of Silencing"* quickly became one of the most heavily cited feminist epistemology papers of the twenty-first century.',
      'In her widely discussed essay *"How Is This Paper Philosophy?"* (2012), she playfully yet sharply challenged the "culture of justification" in academic philosophy that often forces marginalized scholars to prove their work even belongs in the discipline.',
      'Her concept of *testimonial smothering* is now routinely applied far beyond philosophy—in doctor–patient communication studies, courtroom testimony analysis, and workplace diversity research.',
    ],
    triviaHi: [
      'Dotson का 2011 का लेख *"Tracking Epistemic Violence, Tracking Practices of Silencing"* 21वीं सदी के सबसे ज़्यादा cite किए गए feminist epistemology लेखों में शामिल है।',
      'उनके मशहूर निबंध *"How Is This Paper Philosophy?"* (2012) ने इस बात पर सीधी चोट की कि कैसे कई विद्वानों को बार-बार यह साबित करने को मजबूर किया जाता है कि उनका काम "असली दर्शन" है भी या नहीं।',
      'उनका *testimonial smothering* सिद्धांत अब सिर्फ philosophy तक सीमित नहीं है—बल्कि डॉक्टर-मरीज़ के संवाद, अदालतों और ऑफिस रिसर्च में भी पढ़ाया जाता है।',
    ],
    memorableQuote: {
      text: 'Testimonial smothering, ultimately, is the truncating of one’s own testimony in order to insure that the testimony contains only content for which one’s audience demonstrates testimonial competence.',
      source: '“Tracking Epistemic Violence, Tracking Practices of Silencing” (Hypatia, 2011)',
    },
  },

  // =========================================================================
  // 7. ALDO LEOPOLD (s1_p39)
  // =========================================================================
  {
    id: 's1_p39',
    semester: 1,
    name: 'Aldo Leopold',
    era: '1887–1948 CE',
    region: 'Burlington, Iowa / Baraboo, Wisconsin, USA',
    tradition: 'Western',
    school: 'Environmental Ethics & Ecocentric Conservation',
    tagline: 'The forester-philosopher who learned to "think like a mountain" and expanded morality to include soils, rivers, plants, and wolves.',
    taglineHi: 'वे जंगल-विज्ञानी और दार्शनिक जिन्होंने "पहाड़ की तरह सोचना" सिखाया और नैतिकता के दायरे में मिट्टी, नदियों, पौधों और भेड़ियों को भी शामिल किया।',
    relatedCourses: [
      { courseId: 'sem1_dse_7', code: 'DSE 7', title: 'Environment and Animal Ethics' },
    ],
    lifeAndContext:
      'Born in Burlington, Iowa in 1887, Aldo Leopold fell in love with rivers, birds, and marshes as a boy and trained at the Yale Forest School—one of America’s earliest forestry programs. He spent years working for the U.S. Forest Service in the rugged Southwest, where he helped establish the world’s first designated wilderness area (the Gila Wilderness in New Mexico, 1924). Later appointed the first professor of game management at the University of Wisconsin–Madison, Leopold bought a worn-out, sandy farm in Baraboo, Wisconsin, restoring its tired soil and prairie plants by hand with his family. In April 1948, just one week after learning his masterpiece *A Sand County Almanac* would be published, he died of a heart attack while helping neighbors fight a grass fire.',
    lifeAndContextHi:
      '1887 में अमेरिका के Iowa में जन्मे Aldo Leopold को बचपन से ही नदियों, पक्षियों और जंगलों से गहरा प्यार था, और उन्होंने Yale Forest School से पढ़ाई की। उन्होंने कई साल U.S. Forest Service में काम किया और 1924 में दुनिया का पहला संरक्षित wilderness क्षेत्र (Gila Wilderness) बनाने में भूमिका निभाई। बाद में वे University of Wisconsin में wildlife management के पहले प्रोफेसर बने और एक बंजर फार्म खरीदकर अपने परिवार के साथ हाथों से पेड़-पौधे लगाकर उसे फिर हरा-भरा बनाया। अप्रैल 1948 में अपनी महान किताब *A Sand County Almanac* के छपने की खुशखबरी मिलने के सिर्फ एक हफ्ते बाद, पड़ोसियों की ज़मीन पर लगी आग बुझाते वक्त उनका दिल का दौरा पड़ने से निधन हो गया।',
    majorWorks: [
      {
        title: 'A Sand County Almanac (and Sketches Here and There)',
        yearOrEra: '1949 (posthumous)',
        easySummary:
          'Blending lyrical nature diaries from his Wisconsin farm with razor-sharp philosophy, this classic book ends with the immortal essay *"The Land Ethic."* It urges humans to stop acting like greedy conquerors of nature and start living as respectful citizens of the living earth.',
        easySummaryHi:
          'अपने Wisconsin फार्म की प्यारी डायरियों को गहरी philosophy के साथ जोड़ती यह किताब मशहूर निबंध *"The Land Ethic"* पर खत्म होती है। यह इंसानों से कहती है कि वे प्रकृति के मालिक या विजेता बनने का घमंड छोड़ें और धरती के ज़िम्मेदार सदस्य बनें।',
      },
      {
        title: 'Game Management',
        yearOrEra: '1933',
        easySummary:
          'The very first textbook of wildlife ecology and management, teaching how habitats, food webs, and animal populations interact dynamically. It shifted conservation away from simple predator-shooting toward restoring healthy, balanced ecosystems.',
        easySummaryHi:
          'यह wildlife ecology और management की पहली textbook थी, जिसने सिखाया कि जंगल, खाने की कड़ियाँ (food webs) और जानवरों की आबादी एक-दूसरे से कैसे जुड़ी होती हैं। इसने सिर्फ शिकारी जानवरों को मारने के बजाय पूरे ecosystem को बचाने की राह दिखाई।',
      },
      {
        title: '“The Conservation Ethic” (Journal of Forestry)',
        yearOrEra: '1933',
        easySummary:
          'An early blueprint for *"The Land Ethic,"* tracing how human ethics grew historically—from individual duties, to society, and finally toward the land itself. Leopold warns that pure economic self-interest can never protect ecosystems that lack obvious cash value.',
        easySummaryHi:
          'यह *"The Land Ethic"* का शुरुआती खाका है, जो दिखाता है कि इंसान की नैतिकता कैसे पहले अकेले व्यक्ति से, फिर समाज तक, और अब पूरी ज़मीन व प्रकृति तक फैल रही है। Leopold चेतावनी देते हैं कि सिर्फ पैसों के लालच से वे जीव नहीं बच सकते जिनका बाज़ार में भाव नहीं है।',
      },
    ],
    coreIdeas:
      'Think of a great symphony orchestra: if someone throws out the violins because they look "unprofitable," the whole music collapses. Leopold realized the same thing happens in nature when we judge forests, wetlands, or wolves only by short-term profit—so he called for a *Land Ethic* that expands our circle of moral concern to soils, waters, plants, and animals. Remember his famous turning point as a young ranger: after shooting a mother wolf, he watched a "fierce green fire" fade from her eyes and understood why wiping out wolves causes deer to overgraze and ruin the mountain itself. To live wisely, humanity must step down from being *conqueror* of the land community and learn to be its humble *plain member and citizen*.',
    coreIdeasHi:
      'एक बड़े संगीत के orchestra को सोचिए: अगर कोई कहे कि "बांसुरी से ज़्यादा पैसे नहीं मिलते, इसे बाहर फेंक दो," तो पूरा संगीत बिगड़ जाएगा। Leopold ने समझा कि जब हम सिर्फ मुनाफे के लिए जंगल, तालाब या भेड़ियों को मिटा देते हैं, तो यही तबाही प्रकृति में होती है—इसलिए उन्होंने *Land Ethic* दिया जो हमारी नैतिक ज़िम्मेदारी को मिट्टी, पानी, पौधों और जानवरों तक बढ़ाता है। जवानी में एक मादा भेड़िये को गोली मारने के बाद उसकी आँखों की बुझती "हरी चमक" देखकर उन्हें अहसास हुआ कि भेड़िये खत्म होने पर हिरण बढ़कर पूरा पहाड़ खा जाएंगे। इसलिए इंसान को ज़मीन का *विजेता* बनने के बजाय उसका एक साधारण *सदस्य और नागरिक* बनना सीखना होगा।',
    majorConcepts: [
      {
        term: 'The Land Ethic',
        plainMeaning:
          'Just as ethics gradually grew to forbid slavery and protect fellow citizens, Leopold says the next great leap is treating the *land*—soils, rivers, forests, and wildlife—as part of our moral community rather than mere property to drain dry.',
        deepSignificance:
          'As the foundational manifesto of modern *ecocentrism*, the Land Ethic rejects strict anthropocentrism (human-centeredness) and shifts moral value from isolated individuals to holistic ecological systems. Its famous summary criterion evaluates actions by whether they preserve the *integrity, stability, and beauty* of the biotic community.',
        simpleHi:
          'जैसे इंसानी नैतिकता समय के साथ बढ़कर गुलामी को रोकने और सब नागरिकों की रक्षा करने लगी, वैसे ही अगला बड़ा कदम है *ज़मीन* (मिट्टी, नदियाँ, पेड़ और जीव) को अपनी moral community का हिस्सा मानना, न कि सिर्फ इस्तेमाल करके फेंकने की चीज़। *Ecocentrism* का यह मूल सिद्धांत किसी एक अकेले जीव के बजाय पूरे ecosystem की *integrity, stability और beauty* को बचाना सबसे बड़ा सही काम मानता है।',
      },
      {
        term: 'Biotic Community (Plain Member & Citizen)',
        plainMeaning:
          'Picture the earth not as a warehouse full of goods for humans, but as a bustling neighborhood where bees, oaks, fungi, wolves, rivers, and humans are all neighbors relying on one another.',
        deepSignificance:
          'Reversing the biblical/Baconian metaphor of human "dominion," Leopold argues that conquerors eventually fail because they misunderstand how the ecosystem works. Viewing *Homo sapiens* as a plain member and citizen generates ecological humility and mutual respect.',
        simpleHi:
          'धरती को इंसानों के लिए भरा हुआ गोदाम नहीं, बल्कि एक बड़े मोहल्ले की तरह देखिए जहाँ मधुमक्खियाँ, पेड़, कवक (fungi), भेड़िये, नदियाँ और इंसान—सब एक-दूसरे के सहारे जीने वाले पड़ोसी हैं। Leopold कहते हैं कि प्रकृति पर राज करने वाला घमंडी विजेता आखिर में खुद हार जाता है, क्योंकि उसे इस सिस्टम की बारीकी समझ नहीं आती।',
      },
      {
        term: 'Thinking Like a Mountain',
        plainMeaning:
          'A hunter wants fewer wolves to get more deer; a rancher wants fewer wolves to save cattle; only the *mountain* lives long enough to see that without wolves, booming deer herds strip every bush bare and erode the slope.',
        deepSignificance:
          'This iconic metaphor captures ecological interdependence and long-term systems thinking (today confirmed by *trophic cascade* studies, such as the reintroduction of wolves to Yellowstone). It challenges short-sighted utilitarianism focused only on immediate human comfort.',
        simpleHi:
          'एक शिकारी चाहता है भेड़िये मर जाएं ताकि हिरण बढ़ें; एक चरवाहा भेड़िये मारना चाहता है ताकि गायें बचें—सिर्फ *पहाड़* ही लंबे समय तक देखकर यह समझता है कि भेड़ियों के बिना बहुत ज़्यादा हिरण पूरी हरियाली खाकर पहाड़ की मिट्टी बहा ले जाएंगे। यह शानदार metaphor आज के विज्ञान के *trophic cascade* सिद्धांत से भी पूरी तरह मेल खाता है।',
      },
      {
        term: 'Ecological Conscience',
        plainMeaning:
          'You can’t save nature by laws and fines alone—just like you can’t make people truly honest only by posting police everywhere. We need an *inner sense of care* and love for the living landscape.',
        deepSignificance:
          'Leopold argues that conservation education had failed when it focused only on obeying convenient rules or profitable fixes. Without cultivating an internal *ecological conscience*—rooted in obligation, admiration, and ecological literacy—economic pressures always override half-hearted environmentalism.',
        simpleHi:
          'सिर्फ कानून और जुर्माने से प्रकृति नहीं बच सकती—ठीक वैसे ही जैसे हर जगह पुलिस खड़ी करके लोगों को अंदर से ईमानदार नहीं बनाया जा सकता। हमें अपने अंदर *ecological conscience* जगाना होगा, यानी धरती और उसके जीवों के प्रति सच्ची परवाह और सम्मान, जो मुनाफे के लालच से ऊपर हो।',
      },
    ],
    contributions:
      'Aldo Leopold is widely revered as the father of modern environmental ethics and American wildlife ecology. *A Sand County Almanac* helped ignite the global environmental movement alongside Rachel Carson’s *Silent Spring*, influencing philosophers such as J. Baird Callicott and Arne Næss’s *Deep Ecology*. His Land Ethic transformed conservation policy from harvesting isolated resources into holistic ecosystem restoration, giving environmental thinkers one of the most quoted moral principles of the twentieth century.',
    contributionsHi:
      'Aldo Leopold को आधुनिक environmental ethics और wildlife ecology का पिता माना जाता है। *A Sand County Almanac* ने Rachel Carson की *Silent Spring* के साथ मिलकर दुनिया भर के पर्यावरण आंदोलन को जगाया और J. Baird Callicott व Arne Næss की *Deep Ecology* को गहराई से प्रभावित किया। उन्होंने जंगलों को बचाने की सोच को सिर्फ कुछ संसाधन बचाने से बदलकर पूरे ecosystem को संभालने की दिशा दी।',
    trivia: [
      'Leopold’s beloved rustic "Shack" in Baraboo, Wisconsin—where he wrote many essays of *A Sand County Almanac*—was actually an abandoned chicken coop he and his family repaired together.',
      'During his early career in Arizona and New Mexico, Leopold genuinely supported killing predators like wolves—until the unforgettable death of a mother wolf changed his mind and became the heart of *"Thinking Like a Mountain."*',
      'Originally titled *Great Possessions*, *A Sand County Almanac* was rejected by several publishers before Oxford University Press accepted it in 1948, and it has since sold millions of copies worldwide.',
    ],
    triviaHi: [
      'Wisconsin में Leopold की वह प्यारी झोपड़ी ("The Shack"), जहाँ बैठकर उन्होंने *A Sand County Almanac* के कई निबंध लिखे, असल में एक पुराना टूटा मुर्गीखाना (chicken coop) था जिसे उनके परिवार ने मिलकर ठीक किया था।',
      'अपने शुरुआती करियर में Leopold खुद भेड़ियों को मारने के पक्ष में थे—जब तक एक मादा भेड़िये की मौत के उस दर्दनाक पल ने उनकी पूरी सोच नहीं बदल दी।',
      '*A Sand County Almanac* का पुराना नाम *Great Possessions* था और कई publishers ने इसे छापने से मना कर दिया था; आज इसकी दुनिया भर में लाखों कॉपियाँ बिक चुकी हैं।',
    ],
    memorableQuote: {
      text: 'A thing is right when it tends to preserve the integrity, stability, and beauty of the biotic community. It is wrong when it tends otherwise.',
      source: 'A Sand County Almanac, “The Land Ethic” (1949)',
    },
  },

  // =========================================================================
  // 8. PETER SINGER (s1_p40)
  // =========================================================================
  {
    id: 's1_p40',
    semester: 1,
    name: 'Peter Singer',
    era: 'b. 1946 CE',
    region: 'Melbourne, Australia / Princeton, USA',
    tradition: 'Western',
    school: 'Practical & Preference Utilitarianism, Animal Liberation',
    tagline: 'The blunt, commonsense utilitarian who made the world face factory farming, global poverty, and why suffering matters regardless of species.',
    taglineHi: 'वे सीधे-सच्चे utilitarian दार्शनिक जिन्होंने दुनिया को factory farming, विश्व गरीबी और जानवरों के दर्द पर गहराई से सोचने पर मजबूर किया।',
    relatedCourses: [
      { courseId: 'sem1_dse_7', code: 'DSE 7', title: 'Environment and Animal Ethics' },
      { courseId: 'sem2_ge_4', code: 'GE 4', title: 'Ethics in Practice' },
      { courseId: 'sem4_dse_69', code: 'DSE 69', title: 'Ethics in Governance' },
    ],
    lifeAndContext:
      'Born in Melbourne, Australia in 1946 to Austrian Jewish refugees who escaped the Nazis (though three of his grandparents perished in the Holocaust), Peter Albert David Singer learned early how dangerous dehumanization and moral indifference can be. He studied at the University of Melbourne and Oxford University, where a lunch conversation with fellow students about vegetarianism pushed him to examine the ethics of eating animals. Returning to Monash University and later serving as Ira W. DeCamp Professor of Bioethics at Princeton University, Singer helped launch modern applied ethics. Beyond academia, he sparked the global animal welfare movement and co-founded *The Life You Can Save* to encourage effective charitable giving against extreme poverty.',
    lifeAndContextHi:
      '1946 में ऑस्ट्रेलिया के Melbourne में एक ऐसे परिवार में जन्मे जिनके माता-पिता नाज़ियों से बचकर भागे थे, Peter Singer ने बचपन से समझा कि किसी को "कमतर" मानने का नतीजा कितना भयावह हो सकता है। Melbourne और Oxford University में पढ़ाई के दौरान दोस्तों के साथ लंच पर हुई एक बातचीत ने उन्हें जानवरों के अधिकार और vegetarianism पर सोचने को प्रेरित किया। आगे चलकर वे Monash और Princeton University में bioethics के बड़े प्रोफेसर बने और *The Life You Can Save* जैसी संस्था शुरू की ताकि लोग दुनिया की गरीबी मिटाने के लिए असरदार ढंग से दान कर सकें।',
    majorWorks: [
      {
        title: '“Famine, Affluence, and Morality” (Philosophy & Public Affairs)',
        yearOrEra: '1972',
        easySummary:
          'Triggered by the 1971 East Bengal refugee crisis, this famous essay uses the unforgettable *Shallow Pond* example: if you would ruin your expensive shoes to save a drowning child, you are morally required to spend money saving distant children dying of preventable poverty.',
        easySummaryHi:
          '1971 के East Bengal शरणार्थी संकट से हिलकर लिखे गए इस निबंध में मशहूर *Shallow Pond* example है: अगर आप अपने महंगे जूते खराब करके भी डूबते बच्चे को बचाते हैं, तो दूर गरीबी से मर रहे बच्चों को बचाने में मदद करना भी आपका नैतिक फर्ज़ है।',
      },
      {
        title: 'Animal Liberation',
        yearOrEra: '1975',
        easySummary:
          'Often called the founding text of the modern animal movement, this book exposed brutal conditions inside industrial factory farms and testing labs. Applying Jeremy Bentham’s utilitarian principle, Singer argues that ignoring animal suffering simply because they aren’t human is *speciesism*.',
        easySummaryHi:
          'आधुनिक animal movement की सबसे मशहूर किताब मानी जाने वाली इस रचना ने factory farms और testing labs की क्रूरता को उजागर किया। Jeremy Bentham के तर्क के सहारे Singer बताते हैं कि जानवरों के दर्द को सिर्फ इसलिए नज़रअंदाज़ करना कि वे इंसान नहीं हैं, *speciesism* है।',
      },
      {
        title: 'Practical Ethics',
        yearOrEra: '1979 (3rd ed. 2011)',
        easySummary:
          'One of the clearest textbooks in contemporary ethics, applying consistent utilitarian logic to hard real-world topics: animals, abortion, euthanasia, climate change, refugees, and global aid. Readers often disagree with Singer’s conclusions—and praise how honestly he forces them to test their assumptions.',
        easySummaryHi:
          'यह आधुनिक ethics की सबसे साफ-सुथरी किताबों में से है, जिसमें utilitarian तर्क को जानवर, abortion, euthanasia, climate change और शरणार्थियों जैसे मुश्किल असली मुद्दों पर लागू किया गया है। कई लोग Singer से असहमत होते हैं, पर उनकी ईमानदार तर्क-शैली का लोहा मानते हैं।',
      },
    ],
    coreIdeas:
      'Singer starts from one stubbornly simple question inspired by Jeremy Bentham: "Can they suffer?" If a pig, a calf, or a human child feels real pain, then dismissing that pain simply because of species, skin color, or IQ makes no moral sense. Using clear utilitarian math, he widens the moral circle—first beyond race and sex, then beyond the human species—and pushes affluent people to give away spare income where it saves the most lives. You don’t have to be a saint to follow Singer’s logic, only honest about consistency: if a drowning child right in front of you demands action, distance and luxury clothes cannot excuse looking away from suffering elsewhere.',
    coreIdeasHi:
      'Singer Jeremy Bentham के एक सीधे-सच्चे सवाल से शुरू करते हैं: "क्या वे दर्द महसूस कर सकते हैं?" अगर किसी सूअर, बछड़े या इंसान के बच्चे को सच में दर्द होता है, तो सिर्फ नस्ल, लिंग, IQ या प्रजाति के नाम पर उस दर्द को कम आंकना तर्क के खिलाफ है। Utilitarian सोच से वे नैतिक दायरे को नस्ल और लिंग से आगे बढ़ाकर जानवरों तक ले जाते हैं और अमीर लोगों से पूछते हैं कि जब आपके थोड़े पैसे से किसी की जान बच सकती है तो फालतू खर्च क्यों? Singer संत बनने को नहीं कहते, बस यह कहते हैं कि अगर सामने डूबता बच्चा आपको मदद करने को मजबूर करता है, तो दूरी और महंगे कपड़े देखकर मुंह मत मोड़िए।',
    majorConcepts: [
      {
        term: 'Equal Consideration of Interests',
        plainMeaning:
          'Equal consideration does *not* mean identical treatment (dogs don’t need the right to vote, just as babies don’t). It means an equal amount of pain counts equally—whether felt by a human or a chicken.',
        deepSignificance:
          'Singer draws this foundational principle directly from utilitarian neutrality: moral weight tracks *interests* (rooted in *sentience*, the capacity to suffer or enjoy), not arbitrary biological membership or cognitive tests. This keeps human equality grounded even across differences in intelligence.',
        simpleHi:
          'बराबर ध्यान देने का मतलब एक जैसा व्यवहार नहीं है (कुत्ते को वोट देने का हक नहीं चाहिए, जैसे छोटे बच्चे को नहीं चाहिए)। इसका मतलब है कि बराबर दर्द को बराबर गिना जाए—चाहे वह इंसान को हो या किसी जानवर को। Singer यह विचार *sentience* (सुख-दुख महसूस करने की क्षमता) पर टिकाते हैं, जिससे अक्ल या ताकत के आधार पर भेदभाव खत्म हो जाता है।',
      },
      {
        term: 'Speciesism',
        plainMeaning:
          'Coined by Richard D. Ryder and popularized worldwide by Singer, *speciesism* is prejudice in favor of your own species—just like racism favors your own race and sexism favors your own sex.',
        deepSignificance:
          'Singer compares speciesist justifications to historical defenses of human exploitation. Because non-human animals suffer from confinement, fear, and slaughter, inflicting massive harm on them solely for trivial taste pleasure fails the test of moral consistency.',
        simpleHi:
          'Richard D. Ryder द्वारा गढ़ा और Singer द्वारा मशहूर किया गया *speciesism* अपनी प्रजाति के प्रति पक्षपात है—बिल्कुल नस्लभेद (racism) और लिंगभेद (sexism) की तरह। सिर्फ स्वाद के थोड़े से मज़े के लिए करोड़ों जानवरों को दर्द और कैद देना नैतिक रूप से सही नहीं ठहरता।',
      },
      {
        term: 'Shallow Pond Analogy',
        plainMeaning:
          'You’re wearing brand-new ₹15,000 shoes and spot a toddler drowning in a shallow pond. Obviously you jump in—ruining the shoes matters zero compared to a child’s life. Singer asks: then why don’t we donate that same amount to save a dying child overseas?',
        deepSignificance:
          'Used to establish the demanding utilitarian rule in *"Famine, Affluence, and Morality,"* this thought experiment argues that physical distance and the *bystander effect* carry no moral weight. It directly challenged the traditional sharp line between "mandatory duty" and "optional charity."',
        simpleHi:
          'मान लीजिए आप नए महंगे जूते पहनकर जा रहे हैं और देखते हैं कि एक छोटा बच्चा उथले तालाब में डूब रहा है। ज़ाहिर है आप जूते खराब करके भी उसे बचाएंगे। Singer पूछते हैं: तो फिर हम उतने ही पैसे से दूर किसी भूख या बीमारी से मरते बच्चे की जान क्यों नहीं बचाते? इससे उन्होंने "फ़र्ज़" और "मर्ज़ी के दान" के बीच की पुरानी दीवार को चुनौती दी।',
      },
      {
        term: 'Effective Altruism',
        plainMeaning:
          'If you want to do good with limited time or money, don’t just follow a warm fuzzy feeling—use *evidence and math* to find where every rupee saves the most lives and prevents the most suffering.',
        deepSignificance:
          'Growing out of Singer’s books (*The Life You Can Save*, *The Most Good You Can Do*), Effective Altruism unites practical utilitarianism with rigorous empirical impact evaluation—prioritizing high-leverage interventions like malaria nets, vaccination campaigns, and plant-based food innovation.',
        simpleHi:
          'अगर आपके पास मदद करने के लिए सीमित समय या पैसा है, तो सिर्फ भावनाओं में बहने के बजाय *सबूत और हिसाब* का इस्तेमाल करें ताकि हर एक रुपये से ज़्यादा से ज़्यादा दुख कम हो सके। *Effective Altruism* इसी सोच का आंदोलन है जो malaria nets, टीकों और असरदार मदद जैसे कामों पर ध्यान देता है।',
      },
    ],
    contributions:
      'Peter Singer transformed moral philosophy from quiet armchair analysis into urgent real-world activism, helping create the modern field of *bioethics* and co-founding the *International Association of Bioethics*. His books reshaped global laws regarding battery cages, animal experimentation, and vegetarianism, while his philanthropy writings launched *Effective Altruism*, directing billions toward cost-effective global health charities. At the same time, his uncompromising utilitarian views on bioethics have sparked vital, fierce debates with disability rights advocates and deontologists like Tom Regan.',
    contributionsHi:
      'Peter Singer ने नैतिक दर्शन को बंद कमरों से निकालकर सीधे ज़मीन पर ला खड़ा किया और आधुनिक *bioethics* को नया रूप दिया। उनकी किताबों ने जानवरों की देखभाल, factory farming और vegetarianism के कानूनों व आदतों को बदला, तो *Effective Altruism* के ज़रिए अरबों डॉलर असरदार स्वास्थ्य व गरीबी उन्मूलन संस्थाओं तक पहुँचे। हालाँकि उनके कुछ bioethical विचारों पर दिव्यांगजन अधिकार कार्यकर्ताओं और Tom Regan जैसे दार्शनिकों से तेज़ बहसें भी चली हैं।',
    trivia: [
      'Singer wrote *"Famine, Affluence, and Morality"* in 1971 specifically in response to the humanitarian tragedy unfolding in East Bengal (now Bangladesh), and continues to donate roughly a third of his income to high-impact charities.',
      'In 2005, *Time* magazine named him one of the 100 most influential people in the world; he is also famous for co-editing the *Oxford Guide to Animal Ethics* debates.',
      'Ironically, one of the sharpest academic critics of Singer’s utilitarian defense of animals was fellow animal advocate Tom Regan—who argued that utilitarianism fails to give animals true *rights*.',
    ],
    triviaHi: [
      'Singer ने 1971 में *"Famine, Affluence, and Morality"* खास तौर पर East Bengal (आज का बांग्लादेश) के शरणार्थी संकट से व्यथित होकर लिखा था, और वे खुद अपनी कमाई का लगभग एक-तिहाई हिस्सा असरदार charities में दान करते हैं।',
      '2005 में *Time* magazine ने उन्हें दुनिया के 100 सबसे प्रभावशाली लोगों की लिस्ट में शामिल किया।',
      'दिलचस्प बात यह है कि जानवरों के पक्ष में लड़ने के बावजूद Tom Regan उनके सबसे बड़े आलोचक बने, क्योंकि Regan का मानना था कि utilitarianism जानवरों को असली *अधिकार (rights)* नहीं देता।',
    ],
    memorableQuote: {
      text: 'If it is in our power to prevent something bad from happening, without thereby sacrificing anything of comparable moral importance, we ought, morally, to do it.',
      source: '“Famine, Affluence, and Morality” (Philosophy & Public Affairs, 1972)',
    },
  },

  // =========================================================================
  // 9. TOM REGAN (s1_p41)
  // =========================================================================
  {
    id: 's1_p41',
    semester: 1,
    name: 'Tom Regan',
    era: '1938–2017 CE',
    region: 'Pittsburgh, Pennsylvania / Raleigh, North Carolina, USA',
    tradition: 'Western',
    school: 'Deontological Animal Rights Theory',
    tagline: 'The passionate defender of rights who refused to accept "bigger cages" for animals—arguing they deserve empty cages because each one is a subject-of-a-life.',
    taglineHi: 'जानवरों के अधिकारों के वे मज़बूत वकील जिन्होंने "बड़े पिंजरे" मानने से इनकार कर दिया—और कहा कि हर संवेदनशील जीव के पास जीने का अपना असली हक है।',
    relatedCourses: [
      { courseId: 'sem1_dse_7', code: 'DSE 7', title: 'Environment and Animal Ethics' },
    ],
    lifeAndContext:
      'Born in 1938 in Pittsburgh, Pennsylvania into a working-class family, Tom Regan didn’t start out as an animal rights crusader—in fact, he once worked in a butcher shop during his youth! His moral awakening came in the late 1960s and early 1970s while reading Mahatma Gandhi’s autobiography and grappling with the Vietnam War, leading him to connect non-violence with the death of his beloved dog, Gleco. As a longtime philosophy professor at North Carolina State University, Regan authored over twenty books, delivered electrifying public lectures, and partnered with his wife Nancy to found the Culture and Animals Foundation. He passed away in 2017, remembered as the foremost Kantian-style champion of animal rights.',
    lifeAndContextHi:
      '1938 में अमेरिका के Pittsburgh में जन्मे Tom Regan शुरू से animal rights activist नहीं थे—बल्कि जवानी में तो उन्होंने एक कसाई की दुकान में भी काम किया था! 1960–70 के दशक में Mahatma Gandhi की आत्मकथा पढ़ने, Vietnam युद्ध के विरोध और अपने प्यारे कुत्ते Gleco की मौत के बाद उनकी सोच पूरी तरह बदल गई। वे लंबे समय तक North Carolina State University में philosophy के प्रोफेसर रहे और अपनी पत्नी Nancy के साथ Culture and Animals Foundation बनाया। 2017 में उनके निधन तक वे जानवरों के असली अधिकारों (*rights*) की सबसे मज़बूत आवाज़ बने रहे।',
    majorWorks: [
      {
        title: 'The Case for Animal Rights',
        yearOrEra: '1983',
        easySummary:
          'Widely regarded as the definitive philosophical defense of animal rights, this systematic book challenges both human-centered ethics and Peter Singer’s utilitarianism. Regan builds a Kantian-inspired framework arguing that animals who are *subjects-of-a-life* hold inherent value and strong moral rights.',
        easySummaryHi:
          'इसे जानवरों के अधिकारों पर लिखी सबसे मज़बूत philosophical किताब माना जाता है। इसमें Regan न सिर्फ इंसान-केंद्रित सोच को, बल्कि Peter Singer के utilitarianism को भी चुनौती देते हैं और कहते हैं कि जो जीव *subject-of-a-life* हैं, उनकी अपनी अंदरूनी कीमत (*inherent value*) और पक्के अधिकार होते हैं।',
      },
      {
        title: 'Defending Animal Rights',
        yearOrEra: '2001',
        easySummary:
          'A sharp, engaging collection of essays responding directly to critics of *The Case for Animal Rights*—from biomedical researchers and religious thinkers to philosophers who argue rights belong only to language-using humans.',
        easySummaryHi:
          'इस निबंध संग्रह में Regan अपनी मुख्य किताब पर उठे सभी सवालों के करारे और साफ जवाब देते हैं—चाहे वे medical researchers हों या वे दार्शनिक जो अधिकार सिर्फ बोलने वाले इंसानों तक सीमित रखते हैं।',
      },
      {
        title: 'Empty Cages: Facing the Challenge of Animal Rights',
        yearOrEra: '2004',
        easySummary:
          'Written for general readers rather than specialists, this passionate book explains the difference between *animal welfare* (nicer treatment before slaughter) and *animal rights* (stopping exploitation entirely), calling simply for "empty cages, not larger cages."',
        easySummaryHi:
          'आम पाठकों के लिए सीधी भाषा में लिखी यह किताब *animal welfare* (मारने से पहले थोड़ी बेहतर सुविधा) और *animal rights* (इस्तेमाल ही पूरी तरह बंद करना) के बीच का साफ फर्क समझाती है। इसका मुख्य नारा था: "बड़े पिंजरे नहीं, खाली पिंजरे!"',
      },
    ],
    coreIdeas:
      'Imagine a scientist says, "If we hurt one chimpanzee painfully, we’ll save ten thousand people—so the math says it’s fine!" Utilitarianism might hesitate and look at the totals, yet Tom Regan slams down a bold STOP sign: *individuals are not tools for someone else’s happy outcome*. Just like human infants or adults with severe dementia who cannot write essays or sign contracts, many non-human animals possess memory, desire, fear, joy, and a personal life that matters *to them*. Because each such being is a *subject-of-a-life*, it holds *inherent value*—meaning its life cannot be traded away like a cup of coffee, and our goal shouldn’t be merely gentler farms, but ending their use as resources altogether.',
    coreIdeasHi:
      'मान लीजिए कोई वैज्ञानिक कहे, "अगर हम एक चिम्पैंज़ी को दर्द दें तो दस हज़ार इंसानों की जान बच जाएगी—इसलिए गणित के हिसाब से यह सही है!" Utilitarianism यहाँ कुल फायदा-नुकसान जोड़ सकता है, पर Tom Regan साफ कहते हैं: *रुकिए!* किसी एक जीव को दूसरों के फायदे का औज़ार नहीं बनाया जा सकता। जैसे छोटे बच्चे या भूलने की बीमारी वाले बुज़ुर्ग कानून की किताब नहीं लिख सकते फिर भी उनका अपना सम्मान होता है, वैसे ही कई जानवरों के पास यादें, डर, खुशी और खुद की एक ज़िंदगी होती है। ऐसे हर *subject-of-a-life* की अपनी अंदरूनी कीमत (*inherent value*) होती है, इसलिए मकसद सिर्फ थोड़े बेहतर फार्म बनाना नहीं, बल्कि उन्हें संसाधन मानना ही बंद करना है।',
    majorConcepts: [
      {
        term: 'Subject-of-a-Life',
        plainMeaning:
          'You don’t have to solve calculus or write poetry to matter morally. A being is a *subject-of-a-life* if it has beliefs, desires, perception, memory, feelings of pleasure and pain, and a sense of its own future—meaning *it matters to itself how its life goes*.',
        deepSignificance:
          'Regan builds this criterion (applying conservatively to adult mammals and expanded to birds and others) as a sufficient condition for moral rights. Crucially, it solves the "argument from marginal cases": if babies and cognitively disabled humans retain rights despite lacking abstract reason, so must sentient non-human animals.',
        simpleHi:
          'नैतिक महत्व पाने के लिए गणित या कविता लिखना ज़रूरी नहीं है। जो जीव सोच सकता है, महसूस करता है, याद रखता है, डरता-खुश होता है और जिसके लिए *खुद की ज़िंदगी मायने रखती है*, वह *subject-of-a-life* है। इससे एक बड़ा तर्क मजबूत होता है: अगर छोटे बच्चे और गंभीर मानसिक कमज़ोरी वाले इंसान अधिकार रखते हैं, तो ये जानवर भी वही हक रखते हैं।',
      },
      {
        term: 'Inherent Value vs. Receptacle View',
        plainMeaning:
          'Think of a glass cup versus the juice inside it. Utilitarianism often treats beings like cups (*receptacles*) that matter only because of the happiness or pain inside them; Regan insists every living subject is valuable *in itself*, regardless of how useful it is to others.',
        deepSignificance:
          'Adapting Immanuel Kant’s concept of *dignity* (beyond a mere *price*), Regan asserts that *inherent value* is equal across all subjects-of-a-life—you cannot rank a genius above a toddler or a human above a dog in basic moral worth, nor discard an individual to maximize collective utility.',
        simpleHi:
          'एक कांच के गिलास और उसमें रखे जूस की तुलना कीजिए। Utilitarianism अक्सर जीवों को सिर्फ "बर्तन" (*receptacle*) मानता है जिसकी कीमत उसके अंदर के सुख-दुख से तय होती है। इसके उलट Regan (Immanuel Kant की तरह) कहते हैं कि हर जीव की अपनी *अंदरूनी कीमत (inherent value)* होती है, जो किसी दूसरे के काम आने या न आने पर निर्भर नहीं करती।',
      },
      {
        term: 'Rights View vs. Utilitarianism',
        plainMeaning:
          'Suppose Peter Singer argues that raising a cow happily on green grass and painlessly killing her might be fine if another happy cow replaces her. Regan replies: no! You can’t murder a happy human just because you’ll replace them with another happy one—*rights trump consequences*.',
        deepSignificance:
          'Regan’s *respect principle* strictly forbids aggregation harms that treat individuals as mere means. Moral rights act as protective shields ("trumps," in Ronald Dworkin’s sense) guaranteeing that even great collective benefit cannot justify intentionally violating an innocent subject-of-a-life.',
        simpleHi:
          'मान लीजिए कोई कहे कि अगर एक खुश गाय को बिना दर्द मारे और उसकी जगह दूसरी खुश गाय पाल लें तो कुल खुशी कम नहीं होगी। Regan इस पर नाराज़ होते हैं: किसी खुश इंसान को आप इस तर्क से नहीं मार सकते! इसलिए *rights* (अधिकार) हमेशा नफा-नुकसान के गणित से ऊपर होते हैं और हर बेगुनाह जीव के चारों तरफ सुरक्षा की ढाल बनाते हैं।',
      },
      {
        term: 'Abolitionism (“Empty Cages, Not Larger Cages”)',
        plainMeaning:
          'Imagine someone claiming slavery is acceptable as long as masters give nicer beds and gentler whips. Regan insists the core problem isn’t the size of the cage—it’s locking someone inside a cage in the first place.',
        deepSignificance:
          'This marks the classic boundary between *animal welfarism* (regulating cruelty while keeping animals as property) and *animal rights abolitionism* (dismantling commercial animal agriculture, animal testing, and captive entertainment entirely).',
        simpleHi:
          'अगर कोई कहे कि गुलामी ठीक है बशर्ते मालिक बेहतर बिस्तर दे, तो हम तुरंत कहेंगे कि समस्या बिस्तर की नहीं, *गुलामी* की है! यही फर्क *welfarism* (थोड़ी दया दिखाते हुए इस्तेमाल जारी रखना) और *abolitionism* (जानवरों को संपत्ति मानना पूरी तरह खत्म करना) में है—इसीलिए Regan ने कहा: "बड़े पिंजरे नहीं, खाली पिंजरे!"',
      },
    ],
    contributions:
      'Tom Regan gave the animal rights movement its sharpest deontological backbone, standing beside Peter Singer as one of the two towering founding figures of contemporary animal ethics. His *Rights View* reshaped legal philosophy, bioethics debates over animal experimentation, and activist strategies worldwide—shifting countless campaigns from minor welfare reforms toward abolitionist rights. Even philosophers who disagree on where to draw the line of *subject-of-a-life* credit Regan with forcing Kantian ethics to face the non-human world squarely.',
    contributionsHi:
      'Tom Regan ने animal rights आंदोलन को सबसे मज़बूत अधिकार-आधारित (deontological) तर्क दिया और वे Peter Singer के साथ आधुनिक animal ethics के दो सबसे बड़े स्तंभ बने। उनके *Rights View* ने कानून, bioethics और आंदोलनों की सोच को बदला—और कई अभियानों को सिर्फ सुधार के बजाय पूर्ण आज़ादी की मांग की तरफ मोड़ा। उनसे असहमत दार्शनिक भी मानते हैं कि उन्होंने Kant की नैतिकता को जानवरों की दुनिया से सामना करने पर मजबूर कर दिया।',
    trivia: [
      'Before becoming a world-famous animal rights philosopher, young Tom Regan actually worked part-time in a butcher shop—an experience he later reflected on with striking candor.',
      'Regan often cited Mahatma Gandhi’s philosophy of *ahiṃsā* as a decisive spark that pushed him toward vegetarianism and non-violent animal advocacy in the late 1960s.',
      'He loved music and the arts, and with his wife Nancy founded the Culture and Animals Foundation to fund painters, filmmakers, and scholars exploring compassion toward animals.',
    ],
    triviaHi: [
      'दुनिया भर में animal rights के लिए प्रसिद्ध होने से पहले, जवानी में Tom Regan ने एक कसाई की दुकान में part-time काम किया था।',
      'Regan कई बार मानते थे कि 1960 के दशक में Mahatma Gandhi की *ahiṃsā* की किताबों ने उन्हें vegetarianism और अहिंसक animal activism की राह पर मोड़ा।',
      'अपनी पत्नी Nancy के साथ उन्होंने Culture and Animals Foundation बनाया ताकि कलाकार, फिल्मकार और लेखक जानवरों के प्रति करुणा को कला के ज़रिए फैला सकें।',
    ],
    memorableQuote: {
      text: 'The fundamental wrong is the system that allows us to view animals as our resources, here for us—to be eaten, or surgically manipulated, or exploited for sport or money.',
      source: '“The Case for Animal Rights,” in In Defense of Animals (1985)',
    },
  },

  // =========================================================================
  // 10. ALAN M. TURING (s1_p42)
  // =========================================================================
  {
    id: 's1_p42',
    semester: 1,
    name: 'Alan M. Turing',
    era: '1912–1954 CE',
    region: 'London / Cambridge / Bletchley Park / Manchester, UK',
    tradition: 'Western',
    school: 'Foundations of Computing, Philosophy of Mind & AI',
    tagline: 'The genius codebreaker who invented the blueprint of modern computers and asked the question that still defines AI: "Can machines think?"',
    taglineHi: 'वे जीनियस कोडब्रेकर जिन्होंने आज के कंप्यूटर की बुनियाद रखी और वह सवाल पूछा जो आज भी AI की जान है: "क्या मशीनें सोच सकती हैं?"',
    relatedCourses: [
      { courseId: 'sem1_ge_1', code: 'GE 1', title: 'Introduction to Cognitive Science' },
    ],
    lifeAndContext:
      'Born in London in 1912, Alan Mathison Turing showed extraordinary gifts for mathematics and puzzles from childhood, reading Einstein and devising clever experiments at boarding school. At King’s College, Cambridge, in 1936, he imagined an imaginary tape-reading machine that solved a major crisis in logic—and accidentally sketched the universal blueprint for every laptop and smartphone on Earth. During World War II, his brilliant codebreaking work on the German *Enigma* cipher at Bletchley Park helped shorten the war and save millions of lives. Tragically, in 1952 Turing was prosecuted under unjust British laws for being gay and forced to undergo chemical castration; he died in 1954 at just forty-one, receiving a formal royal pardon only in 2013.',
    lifeAndContextHi:
      '1912 में लंदन में जन्मे Alan Mathison Turing को बचपन से ही गणित और पहेलियों का गज़ब का शौक था। 1936 में Cambridge में उन्होंने कागज़ की एक पट्टी पढ़ने वाली काल्पनिक मशीन सोची—जिसने आगे चलकर दुनिया के हर कंप्यूटर और स्मार्टफोन का नक्शा बना दिया। दूसरे विश्व युद्ध में Bletchley Park में जर्मनी के *Enigma* कोड को तोड़कर उन्होंने लाखों लोगों की जान बचाई। पर बेहद दुख की बात है कि 1952 में उस समय के अन्यायी ब्रिटिश कानूनों ने उन्हें gay होने की सज़ा दी, और सिर्फ 41 साल की उम्र में 1954 में उनकी मृत्यु हो गई; 2013 में जाकर उन्हें शाही माफी मिली।',
    majorWorks: [
      {
        title: '“On Computable Numbers, with an Application to the Entscheidungsproblem”',
        yearOrEra: '1936',
        easySummary:
          'At just twenty-four, Turing invented the imaginary *Turing Machine*—a simple strip of tape reading and writing symbols by fixed rules—to prove that not every mathematical question can be solved mechanically by an algorithm. Along the way, he conceived the *Universal Turing Machine*, the birth of programmable software.',
        easySummaryHi:
          'सिर्फ चौबीस साल की उम्र में Turing ने *Turing Machine* का विचार पेश किया और साबित किया कि गणित का हर सवाल किसी तय नियम (algorithm) से हल नहीं हो सकता। इसी लेख में उन्होंने *Universal Turing Machine* बनाई—जो आज के software की असली शुरुआत थी।',
      },
      {
        title: '“Intelligent Machinery” (National Physical Laboratory Report)',
        yearOrEra: '1948 (published posthumously 1968)',
        easySummary:
          'Decades ahead of its time, this hidden report sketched ideas astonishingly close to modern neural networks ("unorganized machines"), reinforcement learning ("pleasure–pain systems"), and embodied intelligence. Turing argued that a smart machine might learn much like a human child.',
        easySummaryHi:
          'अपने वक्त से कई दशक आगे के इस रिपोर्ट में Turing ने आज के neural networks ("unorganized machines") और reinforcement learning जैसे विचार पेश किए। उन्होंने कहा कि एक तेज़ मशीन को सब कुछ रटाने के बजाय किसी बच्चे की तरह सीखने दिया जा सकता है।',
      },
      {
        title: '“Computing Machinery and Intelligence” (Mind)',
        yearOrEra: '1950',
        easySummary:
          'The single most famous paper in the philosophy of artificial intelligence. Instead of wrestling with fuzzy definitions of "thinking," Turing proposes the *Imitation Game* (now the Turing Test), systematically answers nine classic objections—from theology to consciousness—and predicts machines will one day converse convincingly.',
        easySummaryHi:
          'AI की philosophy का यह सबसे मशहूर निबंध है। "सोचना" की उलझी हुई परिभाषा के बजाय Turing इसमें *Imitation Game* (Turing Test) सुझाते हैं और नौ बड़े एतराज़ों का शानदार जवाब देते हुए भविष्यवाणी करते हैं कि एक दिन मशीनें इंसानों की तरह समझदारी से बातचीत करेंगी।',
      },
    ],
    coreIdeas:
      'Think of a chef following a super-clear recipe card: read a symbol, write a symbol, move left or right. Turing proved that any step-by-step calculation a human "computer" can perform can be executed by a single programmable *Universal Machine*—meaning the mind itself might work like a form of information processing (the spark of modern cognitive science!). Turning to artificial intelligence in 1950, he replaced the vague puzzle "Can machines think?" with a practical challenge: if a computer chats with you over text so naturally that you can’t reliably tell it apart from a human, shouldn’t we count that as thinking? Even more remarkably, he foresaw that true intelligence wouldn’t come only from hand-coded rules, but from building a "child-machine" that learns from experience.',
    coreIdeasHi:
      'एक ऐसे रसोइये को सोचिए जो बिल्कुल सीधी recipe पढ़कर काम करता है: एक निशान पढ़ो, नया लिखो, बाएँ या दाएँ बढ़ो। Turing ने साबित किया कि नियम के हिसाब से होने वाला हर हिसाब-किताब एक ही *Universal Machine* कर सकती है—जिससे cognitive science में यह बड़ा विचार जागा कि शायद इंसान का दिमाग भी information processing जैसा ही है! 1950 में उन्होंने "क्या मशीनें सोच सकती हैं?" को एक practical test से बदल दिया: अगर टेक्स्ट चैट पर कोई मशीन इतनी स्वाभाविक बात करे कि आप उसे इंसान से अलग न पहचान सकें, तो उसे सोचना क्यों न मानें? उन्होंने यह भी पहले ही भांप लिया था कि असली intelligence सिर्फ नियम डालने से नहीं, बल्कि बच्चे की तरह *सीखने वाली मशीन* बनाने से आएगी।',
    majorConcepts: [
      {
        term: 'Turing Machine & Universality',
        plainMeaning:
          'Picture an endless paper tape divided into squares, a tiny head that reads or erases `0` and `1`, and a short rulebook. Amazingly, one special "Universal" version of this toy gadget can pretend to be *any* other calculating machine just by reading its instructions off the tape.',
        deepSignificance:
          'This formal model anchored the *Church–Turing Thesis* (defining what "computable" means mathematically) and gave philosophy of mind its founding metaphor—*computationalism*, the view that cognitive processes are rule-governed manipulations of formal symbols.',
        simpleHi:
          'एक लंबी कागज़ की पट्टी सोचिए जिस पर `0` और `1` लिखे हैं और एक छोटा रीडर उन्हें पढ़कर बदलता है। कमाल की बात यह है कि इसकी एक *Universal* मशीन सिर्फ निर्देश पढ़कर *किसी भी* दूसरी मशीन की नकल कर सकती है! यही विचार आज के कंप्यूटर और cognitive science के *computationalism* (कि दिमाग भी symbols और नियमों से चलता है) की नींव बना।',
      },
      {
        term: 'The Imitation Game (Turing Test)',
        plainMeaning:
          'An unseen judge chats by keyboard with a human and a computer. If the computer fools the judge as often as a real human does, Turing says it passes the test for intelligent behavior—no peeking at silicon chips or flesh required.',
        deepSignificance:
          'By replacing essentialist metaphysics ("does it have a soul?") with an operational behavioral test, Turing launched decades of philosophical debate—most famously prompting John Searle’s *Chinese Room Argument* questioning whether passing a test proves genuine understanding (*semantics*) or mere clever symbol-shuffling (*syntax*).',
        simpleHi:
          'एक जज बिना देखे कीबोर्ड चैट पर एक इंसान और एक मशीन से बात करता है। अगर मशीन इतनी अच्छी बातचीत करे कि जज उसे इंसान से अलग न पकड़ पाए, तो वह *Turing Test* पास कर लेती है। इसी विचार ने आगे John Searle जैसे दार्शनिकों को *Chinese Room Argument* देने को प्रेरित किया—कि क्या सही जवाब देना असली समझ (*semantics*) है या सिर्फ स्मार्ट नकल (*syntax*)?',
      },
      {
        term: 'The Halting Problem (Limits of Computation)',
        plainMeaning:
          'Could you write a master "bug-checker" program that looks at *any* other program and tells you for sure whether it will eventually stop or loop forever? Using a clever self-referential trick, Turing proved: **no—such a program is mathematically impossible!**',
        deepSignificance:
          'Solving David Hilbert’s *Entscheidungsproblem* in the negative, Turing showed that even formal arithmetic has strict algorithmic boundaries—echoing Kurt Gödel’s incompleteness theorems. This result sparked enduring debates about whether human intuition transcends purely mechanical Turing computation.',
        simpleHi:
          'क्या ऐसा कोई सुपर प्रोग्राम बन सकता है जो दुनिया के *हर* दूसरे प्रोग्राम को देखकर पक्का बता दे कि वह रुकेगा या अनंत काल तक घूमता रहेगा? एक कमाल के लॉजिकल पेंच से Turing ने साबित किया कि **नहीं—ऐसा असंभव है!** इससे गणित और तर्क की सीमाएँ सामने आईं और यह बहस भी उठी कि क्या इंसान की समझ सिर्फ मशीन की गिनती से बड़ी है।',
      },
      {
        term: 'Lady Lovelace’s Objection & Child-Machines',
        plainMeaning:
          'Ada Lovelace warned that a machine can only do whatever we explicitly tell it—it can never "originate" anything truly new. Turing replied: humans surprise us all the time even though we follow rules, and a machine programmed to *learn* can surprise its own creator.',
        deepSignificance:
          'In his 1950 paper, Turing rejected rigid top-down programming as the sole route to intelligence, championing "child-machines" educated through trial, error, and feedback. This remarkably anticipated modern machine learning and deep neural networks decades before computing power caught up.',
        simpleHi:
          'Ada Lovelace ने कहा था कि मशीन सिर्फ वही कर सकती है जो हम उसे सिखाते हैं, वह कभी कुछ नया नहीं खोज सकती। Turing ने जवाब दिया कि इंसान भी नियमों से चलता है फिर भी नया करता है—और अगर हम *बच्चे जैसी सीखने वाली मशीन* बनाएं जो अनुभव और गलतियों से सीखे, तो वह अपने बनाने वाले को भी चौंका सकती है। यही आज की machine learning का सपना था।',
      },
    ],
    contributions:
      'Alan Turing almost single-handedly founded theoretical computer science, shaped early artificial intelligence, and supplied the core computational metaphor that launched the *Cognitive Revolution* of the 1950s. His wartime codebreaking saved countless lives, while his later mathematical biology paper (1952) explained how zebra stripes and leopard spots emerge from simple chemical rules (*morphogenesis*). In 2021, the Bank of England honored his monumental legacy by placing his portrait on the £50 banknote.',
    contributionsHi:
      'Alan Turing ने अकेले दम पर computer science की नींव रखी, AI का रास्ता दिखाया और *Cognitive Revolution* को उसका सबसे ताकतवर उदाहरण (कंप्यूटर) दिया। युद्ध में कोड तोड़कर उन्होंने लाखों जानें बचाईं, तो 1952 के अपने biology पेपर में यह भी समझाया कि ज़ेबरा की धारियाँ और तेंदुए के धब्बे कैसे बनते हैं (*morphogenesis*)। 2021 में ब्रिटेन के £50 के नोट पर उनकी तस्वीर छापकर उन्हें ऐतिहासिक सम्मान दिया गया।',
    trivia: [
      'Turing was an accomplished marathon runner whose best time (2 hours 46 minutes) came close to Olympic qualifying standards in 1948.',
      'During the war at Bletchley Park, he kept his coffee mug chained to a radiator so nobody could steal it—and wore a gas mask while biking during hay-fever season.',
      'In his 1950 *Mind* paper, Turing also answered the "Argument from Consciousness" and "Theological Objection," boldly predicting that by the year 2000 an average interrogator would have no more than a 70% chance of spotting a machine after five minutes of questioning.',
    ],
    triviaHi: [
      'Turing एक बेहतरीन मैराथन धावक भी थे—1948 में उनका बेस्ट टाइम (2 घंटे 46 मिनट) Olympic लेवल के करीब पहुँच गया था।',
      'युद्ध के दिनों में Bletchley Park में वे अपने कॉफी मग को हीटर से ज़ंजीर से बाँध कर रखते थे ताकि कोई उसे ले न जाए, और धूल की एलर्जी (hay fever) से बचने के लिए साइकिल चलाते समय gas mask पहनते थे।',
      '1950 के पेपर में उन्होंने भविष्यवाणी की थी कि साल 2000 तक मशीनें इतनी स्मार्ट हो जाएँगी कि पाँच मिनट की चैट में आम इंसान कम से कम 30% बार धोखा खा जाएगा।',
    ],
    memorableQuote: {
      text: 'I propose to consider the question, ‘Can machines think?’',
      source: '“Computing Machinery and Intelligence” (Mind, 1950)',
    },
  },

  // =========================================================================
  // 11. NOAM CHOMSKY (s1_p43)
  // =========================================================================
  {
    id: 's1_p43',
    semester: 1,
    name: 'Noam Chomsky',
    era: 'b. 1928 CE',
    region: 'Philadelphia / MIT, Cambridge, MA / Tucson, USA',
    tradition: 'Western',
    school: 'Generative Linguistics & Cognitive Rationalism',
    tagline: 'The rebel linguist who overturned behaviorism by proving every child’s brain arrives wired for language.',
    taglineHi: 'वे बागी भाषाविद जिन्होंने behaviorism को हिलाकर रख दिया और दिखाया कि हर बच्चे का दिमाग भाषा सीखने की जन्मजात ताकत लेकर आता है।',
    relatedCourses: [
      { courseId: 'sem1_ge_1', code: 'GE 1', title: 'Introduction to Cognitive Science' },
    ],
    lifeAndContext:
      'Born in Philadelphia in 1928 to a family of Jewish scholars and Hebrew teachers, Avram Noam Chomsky grew up surrounded by books on grammar, history, and social justice. He studied linguistics at the University of Pennsylvania under Zellig Harris before joining the Massachusetts Institute of Technology (MIT) in 1955, where he spent over six decades transforming linguistics, cognitive science, and computer science (and later taught at the University of Arizona). Beyond the lecture hall, Chomsky became one of the most prominent—and controversial—public intellectuals and anti-war critics in modern history. Yet in philosophy and cognitive science, his enduring revolution remains how he brought the *unseen mind* back into serious scientific study.',
    lifeAndContextHi:
      '1928 में अमेरिका के Philadelphia शहर में विद्वानों और भाषा-शिक्षकों के परिवार में जन्मे Noam Chomsky बचपन से ही किताबों, व्याकरण और समाज के सवालों के बीच पले-बढ़े। 1955 में वे MIT से जुड़े और साठ साल से ज़्यादा समय तक linguistics, cognitive science और computer science की दिशा बदलते रहे। क्लासरूम के बाहर वे दुनिया के सबसे चर्चित राजनीतिक आलोचकों और युद्ध-विरोधी विचारकों में से भी रहे। पर दर्शन और cognitive science में उनका सबसे बड़ा कमाल यह है कि उन्होंने *अंदरूनी मन (mind)* को फिर से विज्ञान के केंद्र में ला खड़ा किया।',
    majorWorks: [
      {
        title: 'Syntactic Structures',
        yearOrEra: '1957',
        easySummary:
          'A slim, electrifying book that launched generative grammar and changed linguistics overnight. Using the unforgettable nonsense sentence *"Colorless green ideas sleep furiously,"* Chomsky proved that a sentence can be perfectly grammatical even when it makes zero logical sense—showing syntax obeys its own inner rules.',
        easySummaryHi:
          'यह छोटी लेकिन धमाकेदार किताब generative grammar की शुरुआत मानी जाती है। अपने मशहूर अजीब वाक्य *"Colorless green ideas sleep furiously"* के सहारे Chomsky ने दिखाया कि एक वाक्य मतलब के बिना भी व्याकरण से एकदम सही हो सकता है—यानी syntax के अपने अलग नियम होते हैं।',
      },
      {
        title: '“A Review of B. F. Skinner’s Verbal Behavior” (Language)',
        yearOrEra: '1959',
        easySummary:
          'Perhaps the most famous book review in cognitive science history. Chomsky dismantled strict behaviorism’s claim that children learn language simply through imitation, rewards, and punishment—clearing the path for modern cognitive psychology and innate mental structures.',
        easySummaryHi:
          'Cognitive science के इतिहास का सबसे मशहूर book review! इसमें Chomsky ने B. F. Skinner के behaviorism की इस बात को ध्वस्त कर दिया कि बच्चे सिर्फ नकल, इनाम और डाँट से भाषा सीखते हैं—और इस तरह आधुनिक cognitive psychology के लिए रास्ता साफ किया।',
      },
      {
        title: 'Aspects of the Theory of Syntax',
        yearOrEra: '1965',
        easySummary:
          'Chomsky’s classic mature statement of transformational grammar, distinguishing *deep structure* from *surface structure*, and *competence* (your inner knowledge of language) from *performance* (your messy real-life speech full of slips and pauses).',
        easySummaryHi:
          'इस किताब में Chomsky ने *deep structure* बनाम *surface structure*, और *competence* (दिमाग में छिपा भाषा का असली ज्ञान) बनाम *performance* (बोलने में होने वाली रुकावटें और गलतियाँ) का साफ फर्क समझाया।',
      },
    ],
    coreIdeas:
      'Think about a four-year-old child who effortlessly invents brand-new sentences she has never heard before—like "Why did the purple elephant jump on my toast?"—and rarely breaks tricky grammar rules even though parents hardly ever give grammar lectures. Chomsky argued that *behaviorism* (treating the brain as a blank slate shaped only by rewards) could never explain that creative miracle. Instead, echoing Descartes’s rationalism, he proposed an innate human *language faculty* equipped with *Universal Grammar*—a shared inner blueprint beneath Hindi, English, Swahili, and Mandarin alike. Language isn’t merely a pile of memorized habits; it is a creative, rule-governed mirror of the human mind.',
    coreIdeasHi:
      'एक चार साल के बच्चे के बारे में सोचिए जो आराम से ऐसा बिल्कुल नया वाक्य बना लेता है जो उसने पहले कभी नहीं सुना—"नीला हाथी मेरी रोटी पर क्यों कूदा?"—जबकि उसके माता-पिता ने कभी उसे व्याकरण की क्लास नहीं दी! Chomsky ने कहा कि *behaviorism* (जो दिमाग को सिर्फ इनाम-सज़ा से भरने वाली कोरी स्लेट मानता है) इस चमत्कार को नहीं समझा सकता। Descartes के rationalism की तरह वे मानते हैं कि इंसान का दिमाग एक जन्मजात *Universal Grammar* लेकर आता है, जो हिंदी, अंग्रेज़ी, स्वाहिली और मंदारिन—सबके नीचे एक साझी बुनियाद है। भाषा रटी हुई आदत नहीं, बल्कि दिमाग की रचनात्मक ताकत का आईना है।',
    majorConcepts: [
      {
        term: 'Universal Grammar (UG)',
        plainMeaning:
          'Think of your brain coming pre-installed with a flexible operating system for language, ready to tune into Hindi, Tamil, or French depending on what you hear as a baby. Beneath surface differences, all human languages share deep structural rules.',
        deepSignificance:
          'Reviving *rationalist nativism* against Lockean/Skinnerian empiricism, UG posits innate, domain-specific biological constraints on how human grammars can be structured—later refined into *Principles and Parameters* (and the *Minimalist Program*).',
        simpleHi:
          'समझिए कि इंसान का दिमाग एक pre-installed operating system के साथ पैदा होता है, जो बचपन के माहौल के हिसाब से हिंदी, तमिल या अंग्रेज़ी सीख लेता है। बाहर से अलग दिखने पर भी दुनिया की सभी भाषाओं की गहराई में कुछ साझे नियम छिपे होते हैं। इसे *Universal Grammar* कहते हैं—जिसने Lockean empiricism के मुकाबले *nativism* को फिर जीवित किया।',
      },
      {
        term: 'Poverty of the Stimulus',
        plainMeaning:
          'Toddlers hear messy, half-finished sentences, coughs, and slang—yet somehow figure out complex grammar without ever getting tested on textbook rules. The input they hear is too skimpy (*impoverished*) to explain the rich mastery they quickly achieve.',
        deepSignificance:
          'This famous inductive argument directly challenges pure behaviorism and simple statistical mimicry. If children reliably avoid ungrammatical mistakes they were never corrected on, Chomsky infers that internal cognitive architecture must bridge the gap between sparse experience and rich grammatical competence.',
        simpleHi:
          'छोटे बच्चे रोज़ अधूरे वाक्य, बीच में अटकना और आम बोलचाल सुनते हैं, फिर भी बिना किसी व्याकरण की किताब के कठिन नियम पकड़ लेते हैं। इसे *Poverty of the Stimulus* कहते हैं—मतलब जो अनुभव उन्हें बाहर से मिलता है वह बहुत कम है, इसलिए दिमाग के अंदर का जन्मजात ढाँचा ही इस खाली जगह को भरता है।',
      },
      {
        term: 'Competence vs. Performance',
        plainMeaning:
          'When you’re tired or nervous, you might stumble over your words—that messy output is *performance*. Yet your brain still quietly knows the right grammar—that hidden mastery is *competence*.',
        deepSignificance:
          'Chomsky argued that scientific linguistics should primarily explain *competence* (the internalized mental rule system) rather than merely recording surface speech errors (*performance*). This distinction echoes Ferdinand de Saussure’s *langue/parole* while firmly relocating language inside individual cognitive psychology.',
        simpleHi:
          'थकान या घबराहट में कई बार आप बोलते-बोलते अटक जाते हैं—वह असली बोलना *performance* है। पर आपके दिमाग को फिर भी सही व्याकरण पता होता है—वह छिपी समझ *competence* है। Chomsky कहते हैं कि भाषा-विज्ञान को सिर्फ बाहरी गलतियों (*performance*) के बजाय दिमाग के अंदरूनी नियमों (*competence*) को समझना चाहिए।',
      },
      {
        term: 'I-Language vs. E-Language',
        plainMeaning:
          'What we call "Hindi" or "English" in textbooks is an *E-language* (externalized, messy social collection of sentences). *I-language* is the actual internal, individual rule-system humming inside a speaker’s own mind/brain.',
        deepSignificance:
          'Introduced in *Knowledge of Language* (1986), this shift makes linguistics cleanly naturalistic and mentalistic: *I-language* is *Internal, Individual,* and *Intensional*—a real biological object open to cognitive science—whereas *E-language* is an imprecise social abstraction.',
        simpleHi:
          'किताबों में जिसे हम "हिंदी" या "अंग्रेज़ी" कहते हैं, वह बाहर का *E-language* है। जबकि असली *I-language* हर बोलने वाले के दिमाग के अंदर मौजूद वह निजी, जन्मजात नियम-प्रणाली (*Internal, Individual, Intensional*) है जिससे वह नए वाक्य रचता है। इस फर्क से भाषा का अध्ययन पूरी तरह दिमाग के विज्ञान से जुड़ गया।',
      },
    ],
    contributions:
      'Alongside Alan Turing and George Miller, Noam Chomsky sparked the *Cognitive Revolution*, rescuing mind, grammar, and innate knowledge from behaviorist exile. His *Chomsky hierarchy* of formal grammars became an indispensable pillar of computer science and programming-language design (compilers still rely on it today!). In philosophy, he ignited lively modern debates over nativism, empiricism, and—more recently—whether statistical Large Language Models genuinely possess human *I-language* competence or merely mimic surface patterns.',
    contributionsHi:
      'Alan Turing और George Miller के साथ मिलकर Noam Chomsky ने *Cognitive Revolution* की शुरुआत की और मन व जन्मजात ज्ञान को विज्ञान में सम्मान दिलाया। उनकी *Chomsky hierarchy* आज भी computer science और programming languages बनाने का मूल आधार है। Philosophy में उन्होंने जन्मजात ज्ञान बनाम अनुभव की बहस को नया जीवन दिया—और आज वे इस बहस में भी शामिल हैं कि क्या modern AI (LLMs) सच में इंसान जैसी भाषा की समझ रखता है या सिर्फ नकल करता है।',
    trivia: [
      'Chomsky’s famous sentence *"Colorless green ideas sleep furiously"* (1957) even inspired a famous poetry contest at Stanford and became one of the most quoted sentences in linguistics.',
      'Beyond linguistics, Chomsky’s *Chomsky Hierarchy* (Type-0 to Type-3 grammars) directly feeds into how programming compilers check your code for syntax errors.',
      'He is frequently listed among the most cited living scholars in human history—while famously declining to treat AI chatbots like ChatGPT as genuine theories of human language.',
    ],
    triviaHi: [
      'Chomsky का मशहूर वाक्य *"Colorless green ideas sleep furiously"* (1957) इतना चर्चित हुआ कि Stanford में इस पर कविता प्रतियोगिता तक आयोजित की गई।',
      'उनकी *Chomsky Hierarchy* का इस्तेमाल आज भी programming compilers आपके कोड में syntax errors पकड़ने के लिए करते हैं।',
      'वे इतिहास के सबसे ज़्यादा cite किए जाने वाले जीवित विद्वानों में गिने जाते हैं—और हाल के समय में उन्होंने साफ़ कहा है कि ChatGPT जैसे chatbots इंसान की असली भाषा-क्षमता का सही मॉडल नहीं हैं।',
    ],
    memorableQuote: {
      text: 'Colorless green ideas sleep furiously.',
      source: 'Syntactic Structures (1957)',
    },
  },

  // =========================================================================
  // 12. HUBERT L. DREYFUS (s1_p44)
  // =========================================================================
  {
    id: 's1_p44',
    semester: 1,
    name: 'Hubert L. Dreyfus',
    era: '1929–2017 CE',
    region: 'Terre Haute, Indiana / UC Berkeley, USA',
    tradition: 'Western',
    school: 'Phenomenology, Existentialism & Critique of Symbolic AI',
    tagline: 'The Heidegger-loving Berkeley professor who dared tell MIT’s AI pioneers that real human smarts live in the body, not a rulebook.',
    taglineHi: 'UC Berkeley के वे Heidegger-प्रेमी प्रोफेसर जिन्होंने MIT के AI विशेषज्ञों से सीधी टक्कर ली और कहा कि असली इंसानी समझ रटे नियमों में नहीं, शरीर और अनुभव में बसती है।',
    relatedCourses: [
      { courseId: 'sem1_ge_1', code: 'GE 1', title: 'Introduction to Cognitive Science' },
    ],
    lifeAndContext:
      'Born in Terre Haute, Indiana in 1929, Hubert Lederer Dreyfus studied at Harvard University before discovering the continental phenomenologists Martin Heidegger and Maurice Merleau-Ponty—thinkers almost completely ignored by mainstream American analytic philosophy. While teaching at MIT in the 1960s, he grew amused (and alarmed) by bold predictions that computers would match human intelligence within a single generation. After publishing a stinging 1965 RAND Corporation report (*Alchemy and Artificial Intelligence*), he moved to the University of California, Berkeley, where he taught for nearly fifty years, won famous teaching awards, and became the most incisive phenomenological critic of artificial intelligence until his death in 2017.',
    lifeAndContextHi:
      '1929 में अमेरिका के Indiana राज्य में जन्मे Hubert Dreyfus ने Harvard में पढ़ाई की और उस दौर में Martin Heidegger व Maurice Merleau-Ponty को पढ़ा जब अमेरिकी विश्वविद्यालय उन्हें लगभग नज़रअंदाज़ करते थे। 1960 के दशक में MIT में पढ़ाते हुए उन्होंने देखा कि AI वैज्ञानिक दावा कर रहे थे कि बस कुछ ही सालों में कंप्यूटर इंसान जैसी समझ पा लेंगे। उन्होंने 1965 की अपनी रिपोर्ट *Alchemy and Artificial Intelligence* में इस दावे की पोल खोली और आगे UC Berkeley में लगभग पचास साल पढ़ाया। 2017 तक वे AI के सबसे तेज़ और रोचक दार्शनिक आलोचक बने रहे।',
    majorWorks: [
      {
        title: 'What Computers Can’t Do: A Critique of Artificial Reason',
        yearOrEra: '1972 (revised as What Computers Still Can’t Do, 1992)',
        easySummary:
          'This landmark book shook early AI research to its core. Drawing on Heidegger and Merleau-Ponty, Dreyfus argued that human intelligence depends on *embodied background know-how*, mood, and cultural context—things that cannot simply be typed into a giant list of explicit logical rules.',
        easySummaryHi:
          'इस ऐतिहासिक किताब ने शुरुआती AI रिसर्च को हिलाकर रख दिया। Heidegger और Merleau-Ponty के सहारे Dreyfus ने कहा कि इंसानी समझ सिर्फ तर्क के नियमों की लिस्ट नहीं, बल्कि शरीर के अनुभव (*embodied know-how*), माहौल और संस्कृति में रची-बसी होती है।',
      },
      {
        title: 'Mind over Machine (with Stuart E. Dreyfus)',
        yearOrEra: '1986',
        easySummary:
          'Written with his engineer brother Stuart, this accessible book introduces the famous *five-stage model of skill acquisition*—from beginner rule-follower (*novice*) to fluid, intuitive *expert*. It explains why rigid expert-system software often misses the subtle brilliance of seasoned nurses, pilots, or chess grandmasters.',
        easySummaryHi:
          'अपने इंजीनियर भाई Stuart के साथ लिखी इस आसान किताब में उन्होंने कौशल सीखने के पाँच स्तर (*novice* से *expert* तक) समझाए। इसमें बताया गया कि कैसे एक अनुभवी डॉक्टर, पायलट या चेस खिलाड़ी नियमों से आगे बढ़कर सहज अनुभव से फैसले लेता है।',
      },
      {
        title: 'Being-in-the-World: A Commentary on Heidegger’s Being and Time, Division I',
        yearOrEra: '1991',
        easySummary:
          'One of the clearest, most influential English guides to Heidegger ever written. Dreyfus translates dense German jargon into vivid everyday examples—like using a hammer without staring at it—making continental phenomenology crystal clear for analytic philosophers and cognitive scientists.',
        easySummaryHi:
          'Heidegger के सबसे कठिन दर्शन को अंग्रेज़ी में सबसे साफ-सुथरे ढंग से समझाने वाली किताब! Dreyfus ने हथौड़ा चलाने जैसे रोज़मर्रा के examples से continental phenomenology को cognitive science के छात्रों के लिए भी एकदम आसान बना दिया।',
      },
    ],
    coreIdeas:
      'Think of riding a bicycle through a crowded Indian bazaar: do you consciously compute gravity, friction, horn frequencies, and pedestrian velocities using a written rulebook? Of course not—your *body* simply knows how to lean, brake, and weave effortlessly (*embodied coping*). Early symbolic AI—which Dreyfus mocked as *"alchemy"*—assumed thinking is just shuffling disembodied facts and `if–then` rules inside a digital box. Drawing on Heidegger’s *Being-in-the-World* and Merleau-Ponty’s *embodied perception*, Dreyfus insisted that real intelligence requires *caring*, having a body, and living inside a rich background of shared practices where what counts as "relevant" shows up naturally rather than being searched endlessly.',
    coreIdeasHi:
      'भीड़-भरे बाज़ार में साइकिल चलाने के बारे में सोचिए: क्या आप दिमाग में गुरुत्वाकर्षण, सड़क का घर्षण और पैदल चलने वालों की स्पीड का फॉर्मूला लिखकर साइकिल चलाते हैं? बिल्कुल नहीं—आपका *शरीर* अनुभव से खुद संभाल लेता है (*embodied coping*)। शुरुआती symbolic AI (जिसे Dreyfus ने *"alchemy"* कहा) मानता था कि सोचना सिर्फ `if–then` नियमों को तेज़ी से चलाना है। Heidegger और Merleau-Ponty के सहारे Dreyfus ने समझाया कि असली समझ के लिए शरीर, भावना, परवाह और एक जीवित माहौल चाहिए जो अपने आप बताता है कि उस पल *क्या ज़रूरी (relevant)* है।',
    majorConcepts: [
      {
        term: 'Critique of GOFAI (Good Old-Fashioned AI)',
        plainMeaning:
          'Early AI builders thought if you feed a computer millions of facts and `if–then` logic rules, human-level smarts will pop out. Dreyfus pointed out a fatal flaw: real life doesn’t come neatly pre-labeled into textbook facts.',
        deepSignificance:
          'Challenging the rationalist tradition running from Descartes to Newell and Simon’s *Physical Symbol System Hypothesis*, Dreyfus argued that *representation-based* symbolic AI hits a wall because explicit rules always rely on unstated, non-formal background practices (*know-how* vs. *know-that*).',
        simpleHi:
          'शुरुआती AI वैज्ञानिकों (GOFAI) को लगा कि अगर कंप्यूटर में लाखों facts और `if–then` नियम भर दिए जाएं तो वह इंसान जैसा तेज़ हो जाएगा। पर Dreyfus ने कहा कि असली ज़िंदगी किसी किताब की तरह साफ लेबल लगाकर नहीं आती—और लिखित नियमों के पीछे हमेशा एक बिना लिखा अनुभव (*know-how*) काम करता है।',
      },
      {
        term: 'The Frame Problem & Relevance',
        plainMeaning:
          'Imagine telling a robot to make tea while ensuring nothing explodes: should it check if painting the wall blue changes the boiling point? Or whether its shoelace affects gravity? Humans *instantly* ignore dumb irrelevancies; rule-bound AI gets stuck checking them forever.',
        deepSignificance:
          'Philosophically, the *frame problem* exposes how hard it is to formalize context-dependent relevance. Because humans are *already embedded* inside meaningful situations ("Being-in-the-World"), irrelevant details never even enter our focus—whereas disembodied symbolic machines must explicitly compute what *doesn’t* matter.',
        simpleHi:
          'मान लीजिए एक रोबोट को चाय बनाने को कहा गया। उसे कैसे पता चलेगा कि दीवार का रंग या बाहर का ट्रैफिक चाय उबलने से जुड़ा नहीं है? इंसान *तुरंत* फालतू बातें छोड़ देते हैं, पर नियम वाला AI अनंत जांच में फंस जाता है। इसे *frame problem* कहते हैं—जो दिखाता है कि "क्या काम का है" यह समझना कंप्यूटर के लिए कितना कठिन है।',
      },
      {
        term: 'Dreyfus Model of Skill Acquisition',
        plainMeaning:
          'Remember learning to drive or cook? First you stare stiffly at rules (*novice*), slowly gain patterns (*advanced beginner*, *competent*, *proficient*), and finally—as an *expert*—you just *flow* effortlessly without reciting instructions in your head.',
        deepSignificance:
          'Co-developed with Stuart Dreyfus, this five-stage model overturns the myth that experts simply run *faster rules*. True expertise actually *leaves rules behind*, shifting to holistic, intuitive situational responses—explaining why medical care, education, and nursing resist pure algorithmic replacement.',
        simpleHi:
          'ड्राइविंग या खाना बनाना सीखने के दिन याद कीजिए: शुरू में (*novice*) हम हर नियम सोच-सोचकर अटकते हैं, फिर अनुभव बढ़ते-बढ़ते (*advanced beginner*, *competent*, *proficient*) आखिरी स्तर (*expert*) पर नियम याद करने की ज़रूरत ही नहीं रहती—हाथ खुद सही दिशा में चलते हैं। यानी असली expert नियम तेज़ चलाने वाला नहीं, बल्कि नियमों से *ऊपर* उठ चुका होता है।',
      },
      {
        term: 'Embodied Coping (Heideggerian Know-How)',
        plainMeaning:
          'When you walk into your own kitchen in the morning, you reach smoothly for the kettle handle without drawing a mental map of the kitchen first. Your everyday body navigates familiar worlds *before* conscious reflection even starts.',
        deepSignificance:
          'Blending Heidegger’s *ready-to-hand* (*zuhanden*) equipment and Merleau-Ponty’s *intentional arc*, Dreyfus championed non-representational *absorbed coping* as the foundation of cognition. This critique helped push modern cognitive science toward *embodied, embedded, enactive, and extended* (**4E**) cognition—and even pushed later AI toward sub-symbolic neural approaches.',
        simpleHi:
          'सुबह रसोई में घुसते ही बिना पूरा नक्शा दिमाग में बनाए आपका हाथ सीधे केतली के हैंडल पर चला जाता है। Heidegger और Merleau-Ponty से प्रेरित *embodied coping* कहता है कि सोचने से पहले भी हमारा शरीर माहौल से जुड़ा रहता है। इसी सोच ने आधुनिक cognitive science को **4E cognition** (embodied, embedded, enactive, extended) की दिशा दी।',
      },
    ],
    contributions:
      'Hubert Dreyfus was famously ridiculed by early AI labs in the 1960s and 1970s—yet when symbolic AI stalled during the "AI winters," engineers had to admit he had pinpointed real, stubborn bottlenecks. By bringing Heidegger and Merleau-Ponty into dialogue with robotics, psychology, and computer science, he helped pioneer *4E cognition* (embodied, embedded, enactive, extended mind) and inspired researchers like Rodney Brooks to build bodily, situated robots. His *skill acquisition model* is still widely taught in medicine, nursing, aviation, and philosophy of mind.',
    contributionsHi:
      '1960–70 के दशक में AI लैब्स ने Hubert Dreyfus का खूब मज़ाक उड़ाया था—पर जब symbolic AI के दावे "AI winter" में अटक गए, तो इंजीनियरों को भी मानना पड़ा कि Dreyfus ने असली कमज़ोरी पकड़ी थी। Heidegger और Merleau-Ponty को कंप्यूटर विज्ञान से जोड़कर उन्होंने *4E cognition* का रास्ता खोला और Rodney Brooks जैसे वैज्ञानिकों को शरीर-आधारित रोबोट बनाने की प्रेरणा दी। उनका *skill acquisition model* आज भी मेडिकल, नर्सिंग और एविएशन की ट्रेनिंग में पढ़ाया जाता है।',
    trivia: [
      'After Dreyfus wrote in 1965 that computers couldn’t play good chess, MIT AI researchers famously built a chess program (*MacHack VI*) to beat him in 1967—a joyful defeat that still didn’t stop him from pointing out that narrow chess rules aren’t general human common sense.',
      'In his famous 1965 RAND report, Dreyfus joked that calling early rule-based progress a step toward general AI was like claiming *"the first man to climb a tree could claim tangible progress toward flight to the moon."*',
      'His packed, theatrical UC Berkeley lectures on Heidegger’s *Being and Time* were so legendary that podcasts of them drew hundreds of thousands of listeners around the world long after his retirement.',
    ],
    triviaHi: [
      'जब 1965 में Dreyfus ने कहा कि कंप्यूटर बढ़िया चेस नहीं खेल सकता, तो 1967 में MIT वालों ने *MacHack VI* प्रोग्राम बनाकर उन्हें हरा दिया! फिर भी Dreyfus ने मुस्कुराकर याद दिलाया कि चेस के नियम असली इंसानी समझदारी नहीं होते।',
      '1965 की अपनी मशहूर RAND रिपोर्ट में उन्होंने चुटकी ली थी कि शुरुआती AI की तरक्की को असली intelligence की ओर कदम बताना वैसा ही है जैसे *"पेड़ पर चढ़ने वाला पहला इंसान कहे कि उसने चाँद पर उड़ने की दिशा में पक्की तरक्की कर ली है!"*',
      'UC Berkeley में Heidegger पर उनके मज़ेदार लेक्चर इतने मशहूर हुए कि उनके रिटायरमेंट के बाद भी इंटरनेट पर लाखों लोगों ने उन्हें सुना।',
    ],
    memorableQuote: {
      text: 'The first man to climb a tree could claim tangible progress toward flight to the moon.',
      source: 'Alchemy and Artificial Intelligence (RAND Report, 1965)',
    },
  },
];
