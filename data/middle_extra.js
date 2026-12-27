// मिडिल स्कूल (Upper Primary / Middle Level: Class 6–8) अतिरिक्त 150 प्रश्न
// 30 CDP + 30 Hindi + 30 English + 30 Maths & Science + 30 Social Studies = 150
// Combined with data/middle.js (50) => Total 200 unique questions!

(function () {
  const extra = [
    // ==================== CDP EXTRA (30: 11–40) ====================
    {
      id: "M_CDP_11", section: "cdp",
      q_hi: "पियाजे के अनुसार 'औपचारिक संक्रियात्मक अवस्था' (Formal Operational Stage) की आयु सीमा क्या है?",
      q_en: "What is the age range of Piaget's Formal Operational Stage?",
      options_hi: ["2 से 7 वर्ष", "7 से 11 वर्ष", "11 से 15+ वर्ष", "जन्म से 2 वर्ष"],
      options_en: ["2 to 7 years", "7 to 11 years", "11 to 15+ years", "Birth to 2 years"],
      answer: 2,
      exp_hi: "11 वर्ष से ऊपर की औपचारिक संक्रियात्मक अवस्था में अमूर्त एवं परिकल्पनात्मक चिंतन विकसित होता है।",
      exp_en: "In the formal operational stage (11+), adolescents develop abstract and hypothetical reasoning."
    },
    {
      id: "M_CDP_12", section: "cdp",
      q_hi: "अमूर्त चिंतन (Abstract Thinking) और परिकल्पनात्मक-निगमनात्मक तर्क किस अवस्था की पहचान है?",
      q_en: "Abstract thinking and hypothetico-deductive reasoning characterize which stage?",
      options_hi: ["संवेदी-गामक", "पूर्व-संक्रियात्मक", "मूर्त संक्रियात्मक", "औपचारिक संक्रियात्मक"],
      options_en: ["Sensorimotor", "Pre-operational", "Concrete operational", "Formal operational"],
      answer: 3,
      exp_hi: "पियाजे के अनुसार औपचारिक संक्रियात्मक अवस्था में किशोर अमूर्त समस्याओं पर तर्क कर पाते हैं।",
      exp_en: "Hypothetico-deductive reasoning emerges in the formal operational stage."
    },
    {
      id: "M_CDP_13", section: "cdp",
      q_hi: "कोहलबर्ग के अनुसार 'अच्छा लड़का / अच्छी लड़की' (Good Boy–Good Girl) अभिविन्यास किस स्तर में आता है?",
      q_en: "In Kohlberg's theory, the 'Good Boy–Good Girl' orientation belongs to which level?",
      options_hi: ["पूर्व-पारंपरिक स्तर", "पारंपरिक स्तर (Conventional)", "उत्तर-पारंपरिक स्तर", "शैशव स्तर"],
      options_en: ["Pre-conventional level", "Conventional level", "Post-conventional level", "Infancy level"],
      answer: 1,
      exp_hi: "चरण 3 (पारंपरिक स्तर) में व्यक्ति दूसरों की स्वीकृति और सराहना पाने के लिए सही कार्य करता है।",
      exp_en: "Stage 3 (Conventional level) focuses on social approval and maintaining good relationships."
    },
    {
      id: "M_CDP_14", section: "cdp",
      q_hi: "ब्लूम के वर्गीकरण (Bloom's Taxonomy) के अनुसार संज्ञानात्मक पक्ष का सर्वोच्च स्तर कौन सा है? (संशोधित 2001)",
      q_en: "In the revised Bloom's Taxonomy (2001), what is the highest cognitive level?",
      options_hi: ["स्मरण (Remember)", "समझ (Understand)", "विश्लेषण (Analyze)", "सृजन (Create)"],
      options_en: ["Remember", "Understand", "Analyze", "Create"],
      answer: 3,
      exp_hi: "संशोधित ब्लूम वर्गीकरण: Remember → Understand → Apply → Analyze → Evaluate → Create।",
      exp_en: "In the revised taxonomy, 'Create' is at the top of the cognitive hierarchy."
    },
    {
      id: "M_CDP_15", section: "cdp",
      q_hi: "अधिगम का स्थानांतरण (Transfer of Learning) जब पहले सीखा हुआ ज्ञान नए सीखने में सहायक हो, तो वह कहलाता है:",
      q_en: "When previous learning helps in new learning, it is called:",
      options_hi: ["नकारात्मक स्थानांतरण", "सकारात्मक स्थानांतरण", "शून्य स्थानांतरण", "द्विपार्श्विक स्थानांतरण"],
      options_en: ["Negative transfer", "Positive transfer", "Zero transfer", "Bilateral transfer"],
      answer: 1,
      exp_hi: "यदि पूर्व ज्ञान नई क्रिया को आसान बनाए, तो इसे सकारात्मक अधिगम स्थानांतरण कहते हैं।",
      exp_en: "Facilitation of new learning by prior learning is positive transfer."
    },
    {
      id: "M_CDP_16", section: "cdp",
      q_hi: "गिलफोर्ड के 'बुद्धि संरचना मॉडल' (SOI Model) के तीन आयाम कौन से हैं?",
      q_en: "What are the three dimensions of Guilford's Structure of Intellect (SOI) model?",
      options_hi: [
        "संक्रिया, विषय-वस्तु और उत्पाद",
        "स्मृति, भावना और शरीर",
        "पढ़ना, लिखना और बोलना",
        "आनुवंशिकता, वातावरण और समय"
      ],
      options_en: [
        "Operations, Contents, and Products",
        "Memory, Emotion, and Body",
        "Reading, Writing, and Speaking",
        "Heredity, Environment, and Time"
      ],
      answer: 0,
      exp_hi: "जे. पी. गिलफोर्ड ने संक्रिया (Operations), विषय-वस्तु (Contents) और उत्पाद (Products) तीन आयाम बताए।",
      exp_en: "Guilford's SOI model classifies intellect across Operations, Contents, and Products."
    },
    {
      id: "M_CDP_17", section: "cdp",
      q_hi: "डिस्प्रैक्सिया (Dyspraxia) किस प्रकार की कठिनाई है?",
      q_en: "Dyspraxia mainly affects:",
      options_hi: ["गति एवं समन्वय (Motor coordination)", "रंग पहचानना", "सुनना", "केवल गणित"],
      options_en: ["Motor coordination", "Color recognition", "Hearing", "Math only"],
      answer: 0,
      exp_hi: "डिस्प्रैक्सिया शरीर के सूक्ष्म और स्थूल गामक समन्वय को प्रभावित करने वाला विकार है।",
      exp_en: "Dyspraxia impacts physical coordination and motor planning."
    },
    {
      id: "M_CDP_18", section: "cdp",
      q_hi: "किशोरों में 'स्वयं के प्रति अत्यधिक चेतना' (काल्पनिक श्रोता / Imaginary Audience) की अवधारणा किसने दी?",
      q_en: "Who introduced the concept of 'Imaginary Audience' in adolescent egocentrism?",
      options_hi: ["डेविड एल्किंड", "थॉर्नडाइक", "स्किनर", "बिने"],
      options_en: ["David Elkind", "Thorndike", "Skinner", "Binet"],
      answer: 0,
      exp_hi: "डेविड एल्किंड ने किशोरावस्था में Imaginary Audience और Personal Fable की अवधारणा प्रस्तुत की।",
      exp_en: "David Elkind described the imaginary audience and personal fable in adolescence."
    },
    {
      id: "M_CDP_19", section: "cdp",
      q_hi: "सहकारी अधिगम (Cooperative Learning) का मुख्य लाभ क्या है?",
      q_en: "What is the main advantage of Cooperative Learning?",
      options_hi: [
        "अकेले प्रतिस्पर्धा बढ़ाना",
        "टीम वर्क, संवाद और साझा समस्या-समाधान का विकास",
        "शिक्षक को कुछ न पढ़ाना पड़े",
        "केवल तेज़ छात्रों को फायदा"
      ],
      options_en: [
        "Increasing solo competition",
        "Developing teamwork, communication, and shared problem-solving",
        "Avoiding teaching altogether",
        "Helping only fast learners"
      ],
      answer: 1,
      exp_hi: "सहकारी अधिगम में छात्र समूह में एक-दूसरे की सहायता करते हुए सामाजिक व संज्ञानात्मक कौशल सीखते हैं।",
      exp_en: "Cooperative learning fosters collaboration, communication, and peer support."
    },
    {
      id: "M_CDP_20", section: "cdp",
      q_hi: "स्केफोल्डिंग (Scaffolding) शब्द सर्वप्रथम किसने शिक्षा में प्रयोग किया?",
      q_en: "Who first introduced the term 'Scaffolding' in educational psychology?",
      options_hi: ["जेरोम ब्रूनर (वुड व रॉस के साथ)", "सिगमंड फ्रायड", "पावलव", "गाल्टन"],
      options_en: ["Jerome Bruner (with Wood & Ross)", "Sigmund Freud", "Pavlov", "Galton"],
      answer: 0,
      exp_hi: "वुड, ब्रूनर और रॉस (1976) ने सर्वप्रथम Scaffolding शब्द का प्रयोग किया।",
      exp_en: "Wood, Bruner, and Ross coined the term scaffolding in 1976."
    },
    {
      id: "M_CDP_21", section: "cdp",
      q_hi: "व्यक्तिगत भिन्नताओं (Individual Differences) को ध्यान में रखकर पढ़ाने की सर्वोत्तम रणनीति है:",
      q_en: "The best teaching strategy to address individual differences is:",
      options_hi: ["सभी को एक ही गति से रटाना", "विभेदित शिक्षण (Differentiated Instruction)", "केवल व्याख्यान देना", "परीक्षा रद्द करना"],
      options_en: ["Same rote pace for all", "Differentiated Instruction", "Lecture only", "Canceling exams"],
      answer: 1,
      exp_hi: "विभेदित शिक्षण में छात्रों की क्षमता, रुचि व गति के अनुसार सामग्री और गतिविधियाँ अनुकूलित की जाती हैं।",
      exp_en: "Differentiated instruction adapts content, process, and products to learner needs."
    },
    {
      id: "M_CDP_22", section: "cdp",
      q_hi: "अंतर्मुखी और बहिर्मुखी व्यक्तित्व का वर्गीकरण किस मनोवैज्ञानिक ने किया?",
      q_en: "Who classified personalities into Introvert and Extrovert?",
      options_hi: ["कार्ल जुंग", "आलपोर्ट", "कैटेल", "स्किनर"],
      options_en: ["Carl Jung", "Allport", "Cattell", "Skinner"],
      answer: 0,
      exp_hi: "कार्ल जुंग (Carl Jung) ने व्यक्तित्व को अंतर्मुखी (Introvert) और बहिर्मुखी (Extrovert) में विभाजित किया।",
      exp_en: "Carl Jung proposed the introversion–extroversion typology."
    },
    {
      id: "M_CDP_23", section: "cdp",
      q_hi: "स्टर्नबर्ग का 'त्रिचापीय सिद्धांत' (Triarchic Theory of Intelligence) किन तीन तत्वों पर आधारित है?",
      q_en: "Sternberg's Triarchic Theory includes which three types of intelligence?",
      options_hi: [
        "विश्लेषणात्मक, सृजनात्मक एवं व्यावहारिक",
        "केवल भाषायी, गणितीय और संगीतात्मक",
        "शारीरिक, मानसिक और आध्यात्मिक",
        "इनमें से कोई नहीं"
      ],
      options_en: [
        "Analytical, Creative, and Practical",
        "Linguistic, Logical, and Musical only",
        "Physical, Mental, and Spiritual",
        "None of these"
      ],
      answer: 0,
      exp_hi: "रॉबर्ट स्टर्नबर्ग ने Analytical, Creative और Practical तीन प्रकार की बुद्धि बताई।",
      exp_en: "Sternberg identified analytical, creative, and practical intelligence."
    },
    {
      id: "M_CDP_24", section: "cdp",
      q_hi: "रचनात्मकता (Constructivism) के अनुसार छात्र ज्ञान का निर्माण कैसे करते हैं?",
      q_en: "According to Constructivism, how do learners build knowledge?",
      options_hi: [
        "निष्क्रिय रूप से सुनकर",
        "सक्रिय अनुभव और पूर्व ज्ञान को जोड़कर",
        "केवल किताब की नकल करके",
        "शिक्षक की डाँट से"
      ],
      options_en: [
        "Listening passively",
        "Actively connecting experiences with prior knowledge",
        "Copying textbooks verbatim",
        "From teacher scolding"
      ],
      answer: 1,
      exp_hi: "निर्मितिवाद मानता है कि विद्यार्थी सक्रिय भागीदारी और अनुभव से स्वयं ज्ञान का निर्माण करते हैं।",
      exp_en: "Constructivism holds that learners actively construct knowledge from experience."
    },
    {
      id: "M_CDP_25", section: "cdp",
      q_hi: "निम्न में से कौन सी एक 'मानक-संदर्भित परीक्षा' (Norm-Referenced Test) की विशेषता है?",
      q_en: "What characterizes a Norm-Referenced Test?",
      options_hi: [
        "छात्र के प्रदर्शन की तुलना अन्य छात्रों के समूह से करना",
        "केवल पूर्व निर्धारित मानदंड से तुलना",
        "बिना अंक दिए केवल प्रशंसा करना",
        "कोई पाठ्यक्रम न होना"
      ],
      options_en: [
        "Comparing a student's score to a peer group",
        "Comparing only to fixed mastery criteria",
        "Giving praise without scores",
        "Having no syllabus"
      ],
      answer: 0,
      exp_hi: "मानक-संदर्भित परीक्षण रैंकिंग या प्रतिशतक (percentile) के माध्यम से समूह में छात्र की स्थिति दर्शाता है।",
      exp_en: "Norm-referenced tests compare a learner's performance against peers."
    },
    {
      id: "M_CDP_26", section: "cdp",
      q_hi: "NEP 2020 के अनुसार 'मिडिल स्टेज' (Middle Stage) में कौन सी कक्षाएँ शामिल हैं?",
      q_en: "Under NEP 2020, which classes belong to the Middle Stage?",
      options_hi: ["कक्षा 1 से 2", "कक्षा 3 से 5", "कक्षा 6 से 8", "कक्षा 9 से 12"],
      options_en: ["Class 1 to 2", "Class 3 to 5", "Class 6 to 8", "Class 9 to 12"],
      answer: 2,
      exp_hi: "5+3+3+4 मॉडल में '3' वर्ष का Middle Stage कक्षा 6 से 8 तक है।",
      exp_en: "In the 5+3+3+4 structure, the 3-year Middle Stage covers Classes 6–8."
    },
    {
      id: "M_CDP_27", section: "cdp",
      q_hi: "RTE 2009 के अनुसार उच्च प्राथमिक स्तर (कक्षा 6–8) पर आदर्श छात्र-शिक्षक अनुपात क्या है?",
      q_en: "As per RTE 2009, what is the ideal Pupil-Teacher Ratio for Classes 6–8?",
      options_hi: ["25 : 1", "30 : 1", "35 : 1", "45 : 1"],
      options_en: ["25 : 1", "30 : 1", "35 : 1", "45 : 1"],
      answer: 2,
      exp_hi: "उच्च प्राथमिक स्तर (कक्षा 6–8) के लिए आदर्श अनुपात 35:1 निर्धारित किया गया है।",
      exp_en: "RTE 2009 mandates a pupil-teacher ratio of 35:1 for upper primary schools."
    },
    {
      id: "M_CDP_28", section: "cdp",
      q_hi: "मेटाकॉग्निशन (Metacognition) का सरल अर्थ क्या है?",
      q_en: "What does 'Metacognition' simply mean?",
      options_hi: ["तेज़ दौड़ना", "अपनी स्वयं की सोच और सीखने के बारे में सोचना", "केवल याद रखना", "अन्य लोगों की आलोचना करना"],
      options_en: ["Running fast", "Thinking about one's own thinking and learning", "Rote memorization", "Criticizing others"],
      answer: 1,
      exp_hi: "मेटाकॉग्निशन में छात्र स्वयं योजना बनाता है, निगरानी रखता है और अपनी सीखने की प्रक्रिया का मूल्यांकन करता है।",
      exp_en: "Metacognition is awareness and regulation of one's own thought processes."
    },
    {
      id: "M_CDP_29", section: "cdp",
      q_hi: "सीखने में 'पुनर्बलन' (Reinforcement) के सबसे प्रभावी प्रकार में कौन शामिल है?",
      q_en: "What is positive reinforcement in operant conditioning?",
      options_hi: [
        "वांछित व्यवहार के बाद प्रशंसा या पुरस्कार देना",
        "बच्चे को कक्षा से बाहर निकालना",
        "कठोर दंड देना",
        "अवहेलना करना"
      ],
      options_en: [
        "Giving praise or reward after a desired behavior",
        "Sending a student outside",
        "Giving harsh punishment",
        "Ignoring effort"
      ],
      answer: 0,
      exp_hi: "सकारात्मक पुनर्बलन से उस अच्छे व्यवहार के दोबारा होने की संभावना बढ़ जाती है।",
      exp_en: "Positive reinforcement strengthens a behavior by adding a rewarding stimulus."
    },
    {
      id: "M_CDP_30", section: "cdp",
      q_hi: "परामर्श एवं निर्देशन (Guidance & Counselling) मिडिल स्कूल में सबसे अधिक किसलिए आवश्यक है?",
      q_en: "Why are guidance and counselling especially important in middle school?",
      options_hi: [
        "किशोरों के शारीरिक, संवेगात्मक और शैक्षिक परिवर्तनों में सहायता करने के लिए",
        "केवल उपस्थिति जांचने के लिए",
        "अभिभावकों पर जुर्माना लगाने के लिए",
        "स्कूल की दीवार रंगने के लिए"
      ],
      options_en: [
        "To support adolescents through physical, emotional, and academic transitions",
        "Checking attendance only",
        "Fining parents",
        "Painting school walls"
      ],
      answer: 0,
      exp_hi: "किशोरावस्था की चुनौतियों को सही दिशा देने के लिए मार्गदर्शन और परामर्श अत्यावश्यक है।",
      exp_en: "Counselling helps middle schoolers navigate puberty, peer pressure, and academic choices."
    },
    {
      id: "M_CDP_31", section: "cdp",
      q_hi: "एक्शन रिसर्च (Action Research) शिक्षा में किसके द्वारा किया जाता है?",
      q_en: "Who primarily conducts Action Research in schools?",
      options_hi: ["शिक्षक (अपनी कक्षा की तात्कालिक समस्या सुलझाने हेतु)", "केवल विदेशी वैज्ञानिक", "केवल न्यायालय", "सिर्फ छात्र"],
      options_en: ["Teachers (to solve immediate classroom problems)", "Foreign scientists only", "Courts", "Students only"],
      answer: 0,
      exp_hi: "क्रियात्मक अनुसंधान शिक्षक द्वारा अपनी स्वयं की शिक्षण प्रणाली में सुधार के लिए किया जाता है।",
      exp_en: "Action research is practitioner-led inquiry aimed at improving local classroom practice."
    },
    {
      id: "M_CDP_32", section: "cdp",
      q_hi: "सिगमंड फ्रायड के अनुसार व्यक्तित्व के तीन घटक कौन से हैं?",
      q_en: "According to Sigmund Freud, the three structures of personality are:",
      options_hi: ["Id, Ego, Superego", "Body, Mind, Soul", "Input, Process, Output", "Past, Present, Future"],
      options_en: ["Id, Ego, Superego", "Body, Mind, Soul", "Input, Process, Output", "Past, Present, Future"],
      answer: 0,
      exp_hi: "फ्रायड ने इदम् (Id), अहम् (Ego) और पराहम् (Superego) को व्यक्तित्व के तीन घटक बताया।",
      exp_en: "Freud described the mind as composed of the Id, Ego, and Superego."
    },
    {
      id: "M_CDP_33", section: "cdp",
      q_hi: "ADHD का पूर्ण रूप क्या है?",
      q_en: "What does ADHD stand for?",
      options_hi: [
        "Attention Deficit Hyperactivity Disorder",
        "Active Development Health Disorder",
        "Academic Delay High Disorder",
        "Applied Design Health Disease"
      ],
      options_en: [
        "Attention Deficit Hyperactivity Disorder",
        "Active Development Health Disorder",
        "Academic Delay High Disorder",
        "Applied Design Health Disease"
      ],
      answer: 0,
      exp_hi: "ADHD में ध्यान केंद्रित करने में कठिनाई और अतिसक्रियता के लक्षण दिखाई देते हैं।",
      exp_en: "ADHD stands for Attention Deficit Hyperactivity Disorder."
    },
    {
      id: "M_CDP_34", section: "cdp",
      q_hi: "ब्रेल लिपि (Braille Script) का उपयोग किन शिक्षार्थियों के लिए किया जाता है?",
      q_en: "Braille script is used for learners with:",
      options_hi: ["श्रवण बाधिता", "दृष्टि बाधिता (Visual Impairment)", "वाक् बाधिता", "शारीरिक दिव्यांगता"],
      options_en: ["Hearing impairment", "Visual impairment", "Speech impairment", "Locomotor disability"],
      answer: 1,
      exp_hi: "लुई ब्रेल द्वारा विकसित 6-बिंदुओं वाली ब्रेल लिपि दृष्टिबाधित छात्रों के लिए है।",
      exp_en: "Braille is a tactile writing system for visually impaired learners."
    },
    {
      id: "M_CDP_35", section: "cdp",
      q_hi: "निम्न में से कौन सा 'प्रगतिशील शिक्षा' (Progressive Education) का सिद्धांत है?",
      q_en: "Which is a core principle of Progressive Education?",
      options_hi: ["केवल परीक्षा पास करना", "करके सीखना और अनुभव-आधारित शिक्षा", "कठोर अनुशासन व भय", "शिक्षक का एकतरफा भाषण"],
      options_en: ["Passing exams only", "Learning by doing and experiential education", "Fear-based strict discipline", "One-way teacher lecturing"],
      answer: 1,
      exp_hi: "प्रगतिशील शिक्षा लोकतांत्रिक कक्षा, समस्या-समाधान और अनुभव से सीखने पर बल देती है।",
      exp_en: "Progressive education emphasizes experiential learning and problem solving."
    },
    {
      id: "M_CDP_36", section: "cdp",
      q_hi: "'असेसमेंट ऑफ लर्निंग' (Assessment OF Learning) मुख्यतः किस रूप में जाना जाता है?",
      q_en: "'Assessment OF Learning' is mainly known as:",
      options_hi: ["योगात्मक मूल्यांकन (Summative)", "रचनात्मक मूल्यांकन", "निदानात्मक परीक्षण", "सहपाठी आकलन"],
      options_en: ["Summative Assessment", "Formative Assessment", "Diagnostic Test", "Peer Assessment"],
      answer: 0,
      exp_hi: "सत्र के अंत में परिणाम और ग्रेड देने के लिए किया जाने वाला मूल्यांकन योगात्मक (Summative) है।",
      exp_en: "Assessment OF learning is summative, evaluating mastery at the end of a unit or term."
    },
    {
      id: "M_CDP_37", section: "cdp",
      q_hi: "पीयर ट्यूटरिंग (Peer Tutoring) क्या है?",
      q_en: "What is Peer Tutoring?",
      options_hi: [
        "माता-पिता द्वारा कोचिंग",
        "छात्रों द्वारा अपने ही सहपाठियों को पढ़ाने व सहायता करने की विधि",
        "वीडियो गेम खेलना",
        "बोर्ड परीक्षा"
      ],
      options_en: [
        "Coaching by parents",
        "Students teaching and assisting their classmates",
        "Playing video games",
        "Board examinations"
      ],
      answer: 1,
      exp_hi: "पीयर ट्यूटरिंग में एक सहपाठी दूसरे की समझ बढ़ाने में मदद करता है, जिससे दोनों को लाभ होता है।",
      exp_en: "Peer tutoring pairs learners so they help reinforce each other's understanding."
    },
    {
      id: "M_CDP_38", section: "cdp",
      q_hi: "अधिगम वक्र (Learning Curve) में 'पठार' (Plateau) का क्या अर्थ है?",
      q_en: "What does a 'plateau' on a learning curve indicate?",
      options_hi: [
        "सीखने की गति बहुत तेज़ होना",
        "अस्थायी रूप से सीखने की प्रगति रुक जाना या स्थिर होना",
        "हमेशा के लिए भूल जाना",
        "परीक्षा रद्द होना"
      ],
      options_en: [
        "Rapid acceleration in learning",
        "A temporary period of little or no observable progress",
        "Permanent forgetting",
        "Exam cancellation"
      ],
      answer: 1,
      exp_hi: "थकान, प्रेरणा की कमी या कठिन सामग्री के कारण अधिगम प्रगति कुछ समय के लिए स्थिर हो जाती है।",
      exp_en: "A plateau is a flat phase where performance temporarily stops improving."
    },
    {
      id: "M_CDP_39", section: "cdp",
      q_hi: "सांस्कृतिक रूप से विविध कक्षा में शिक्षक का सर्वोत्तम दृष्टिकोण क्या होगा?",
      q_en: "What is the best teacher approach in a culturally diverse classroom?",
      options_hi: [
        "केवल एक संस्कृति को बढ़ावा देना",
        "सभी संस्कृतियों और पृष्ठभूमियों का सम्मान कर उन्हें शिक्षण में शामिल करना",
        "छात्रों को संस्कृति के आधार पर अलग बैठाना",
        "विविधता को समस्या मानना"
      ],
      options_en: [
        "Promoting only one culture",
        "Respecting and integrating all cultural backgrounds into learning",
        "Separating students by culture",
        "Treating diversity as a problem"
      ],
      answer: 1,
      exp_hi: "विविधता एक संसाधन है; सभी छात्रों को समान सम्मान व प्रतिनिधित्व देने से समावेशन बढ़ता है।",
      exp_en: "Culturally responsive teaching treats diversity as an asset."
    },
    {
      id: "M_CDP_40", section: "cdp",
      q_hi: "चिंतनशील शिक्षण (Reflective Teaching) में शिक्षक क्या करता है?",
      q_en: "What does a teacher do in Reflective Teaching?",
      options_hi: [
        "अपनी शिक्षण विधियों का आत्म-मूल्यांकन कर निरंतर सुधार करता है",
        "केवल पुराने नोट्स पढ़ता है",
        "छात्रों की प्रतिक्रिया अनदेखी करता है",
        "एक ही नियम जीवनभर दोहराता है"
      ],
      options_en: [
        "Self-evaluates and continuously improves teaching practices",
        "Reads old notes only",
        "Ignores student feedback",
        "Repeats one rigid rule forever"
      ],
      answer: 0,
      exp_hi: "चिंतनशील शिक्षक अपने प्रत्येक पाठ के बाद सोचता है कि क्या अच्छा रहा और क्या बेहतर हो सकता है।",
      exp_en: "Reflective teachers critically examine their lessons to improve student outcomes."
    },

    // ==================== HINDI EXTRA (30: 11–40) ====================
    {
      id: "M_HIN_11", section: "hindi",
      q_hi: "'महोत्सव' शब्द का सही संधि-विच्छेद है:",
      q_en: "What is the correct sandhi-vicched of 'महोत्सव'?",
      options_hi: ["महा + उत्सव", "महो + त्सव", "मह + उत्सव", "महि + उत्सव"],
      options_en: ["महा + उत्सव", "महो + त्सव", "मह + उत्सव", "महि + उत्सव"],
      answer: 0,
      exp_hi: "महा + उत्सव = महोत्सव (आ + उ = ओ, गुण स्वर संधि)।",
      exp_en: "महा + उत्सव = महोत्सव (Gun Swar Sandhi)."
    },
    {
      id: "M_HIN_12", section: "hindi",
      q_hi: "'सदैव' शब्द में कौन सी संधि है?",
      q_en: "Which sandhi is in 'सदैव'?",
      options_hi: ["दीर्घ संधि", "गुण संधि", "वृद्धि स्वर संधि", "अयादि संधि"],
      options_en: ["दीर्घ संधि", "गुण संधि", "वृद्धि स्वर संधि", "अयादि संधि"],
      answer: 2,
      exp_hi: "सदा + एव = सदैव (आ + ए = ऐ, वृद्धि स्वर संधि)।",
      exp_en: "सदा + एव = सदैव is Vriddhi Swar Sandhi."
    },
    {
      id: "M_HIN_13", section: "hindi",
      q_hi: "'स्वागत' शब्द का सही संधि-विच्छेद क्या है?",
      q_en: "Choose the correct sandhi-vicched of 'स्वागत':",
      options_hi: ["स्व + आगत", "सु + आगत", "स + वागत", "स्वा + गत"],
      options_en: ["स्व + आगत", "सु + आगत", "स + वागत", "स्वा + गत"],
      answer: 1,
      exp_hi: "सु + आगत = स्वागत (उ + आ = वा, यण स्वर संधि)।",
      exp_en: "सु + आगत = स्वागत (Yan Swar Sandhi)."
    },
    {
      id: "M_HIN_14", section: "hindi",
      q_hi: "'नीलकमल' शब्द में कौन सा समास है?",
      q_en: "Which Samas is in 'नीलकमल'?",
      options_hi: ["कर्मधारय समास", "द्विगु समास", "द्वंद्व समास", "अव्ययीभाव समास"],
      options_en: ["कर्मधारय समास", "द्विगु समास", "द्वंद्व समास", "अव्ययीभाव समास"],
      answer: 0,
      exp_hi: "'नीलकमल' (नीला है जो कमल) में विशेषण-विशेष्य संबंध है, अतः कर्मधारय समास है।",
      exp_en: "Adjective-noun relation ('blue lotus') makes it कर्मधारय समास."
    },
    {
      id: "M_HIN_15", section: "hindi",
      q_hi: "'रसोईघर' शब्द में कौन सा समास है?",
      q_en: "Which Samas is in 'रसोईघर'?",
      options_hi: ["तत्पुरुष समास", "द्वंद्व समास", "बहुव्रीहि समास", "द्विगु समास"],
      options_en: ["तत्पुरुष समास", "द्वंद्व समास", "बहुव्रीहि समास", "द्विगु समास"],
      answer: 0,
      exp_hi: "'रसोई के लिए घर' — संप्रदान तत्पुरुष समास।",
      exp_en: "'रसोईघर' (house for cooking) is तत्पुरुष समास."
    },
    {
      id: "M_HIN_16", section: "hindi",
      q_hi: "'चरण कमल बंदौ हरि राई' पंक्ति में कौन सा अलंकार है?",
      q_en: "Which अलंकार is in 'चरण कमल बंदौ हरि राई'?",
      options_hi: ["उपमा", "रूपक", "अनुप्रास", "श्लेष"],
      options_en: ["उपमा", "रूपक", "अनुप्रास", "श्लेष"],
      answer: 1,
      exp_hi: "यहाँ चरण को सीधे कमल का रूप दिया गया है (अभेद आरोप), अतः रूपक अलंकार है।",
      exp_en: "Direct identification of feet with lotus makes it रूपक अलंकार (Metaphor)."
    },
    {
      id: "M_HIN_17", section: "hindi",
      q_hi: "'तरनि तनूजा तट तमाल तरुवर बहु छाए' में कौन सा अलंकार है?",
      q_en: "Which अलंकार is used in 'तरनि तनूजा तट तमाल तरुवर बहु छाए'?",
      options_hi: ["यमक", "अनुप्रास", "रूपक", "उत्प्रेक्षा"],
      options_en: ["यमक", "अनुप्रास", "रूपक", "उत्प्रेक्षा"],
      answer: 1,
      exp_hi: "यहाँ 'त' वर्ण की बार-बार आवृत्ति हुई है, इसलिए अनुप्रास अलंकार है।",
      exp_en: "Repetition of the consonant 'त' is अनुप्रास अलंकार (Alliteration)."
    },
    {
      id: "M_HIN_18", section: "hindi",
      q_hi: "'गोदान' प्रसिद्ध उपन्यास के लेखक कौन हैं?",
      q_en: "Who wrote the famous Hindi novel 'गोदान'?",
      options_hi: ["मुंशी प्रेमचंद", "सूर्यकांत त्रिपाठी निराला", "महादेवी वर्मा", "हरिवंश राय बच्चन"],
      options_en: ["Munshi Premchand", "Nirala", "Mahadevi Verma", "Harivansh Rai Bachchan"],
      answer: 0,
      exp_hi: "'गोदान' उपन्यास सम्राट मुंशी प्रेमचंद की सर्वश्रेष्ठ कृति है।",
      exp_en: "'Godan' is a masterpiece by Munshi Premchand."
    },
    {
      id: "M_HIN_19", section: "hindi",
      q_hi: "'कामायनी' महाकाव्य के रचयिता कौन हैं?",
      q_en: "Who composed the epic poem 'कामायनी'?",
      options_hi: ["जयशंकर प्रसाद", "तुलसीदास", "सूरदास", "कबीरदास"],
      options_en: ["Jaishankar Prasad", "Tulsidas", "Surdas", "Kabirdas"],
      answer: 0,
      exp_hi: "छायावाद के प्रमुख कवि जयशंकर प्रसाद ने 'कामायनी' की रचना की।",
      exp_en: "'Kamayani' was written by Jaishankar Prasad."
    },
    {
      id: "M_HIN_20", section: "hindi",
      q_hi: "'आग में घी डालना' मुहावरे का अर्थ है:",
      q_en: "What does the idiom 'आग में घी डालना' mean?",
      options_hi: ["भोजन बनाना", "क्रोध या झगड़े को और भड़काना", "शांति लाना", "मदद करना"],
      options_en: ["Cooking food", "Making anger or a quarrel worse", "Bringing peace", "Helping"],
      answer: 1,
      exp_hi: "इसका अर्थ किसी विवाद या गुस्से को और अधिक बढ़ा देना है।",
      exp_en: "Equivalent to 'adding fuel to the fire'."
    },
    {
      id: "M_HIN_21", section: "hindi",
      q_hi: "'दुग्ध' तत्सम शब्द का तद्भव रूप क्या है?",
      q_en: "What is the Tadbhav form of the Tatsam word 'दुग्ध'?",
      options_hi: ["दही", "दूध", "घी", "मक्खन"],
      options_en: ["दही", "दूध", "घी", "मक्खन"],
      answer: 1,
      exp_hi: "'दुग्ध' (तत्सम) → 'दूध' (तद्भव)।",
      exp_en: "'दुग्ध' corresponds to the Tadbhav word 'दूध' (milk)."
    },
    {
      id: "M_HIN_22", section: "hindi",
      q_hi: "'हस्त' तत्सम शब्द का तद्भव रूप है:",
      q_en: "What is the Tadbhav form of 'हस्त'?",
      options_hi: ["हाथी", "हाथ", "हड्डी", "हृदय"],
      options_en: ["हाथी", "हाथ", "हड्डी", "हृदय"],
      answer: 1,
      exp_hi: "'हस्त' का तद्भव 'हाथ' होता है (जबकि 'हस्ती' का तद्भव 'हाथी')।",
      exp_en: "'हस्त' becomes 'हाथ' (hand) in Tadbhav."
    },
    {
      id: "M_HIN_23", section: "hindi",
      q_hi: "'अनुराग' शब्द का सही विलोम है:",
      q_en: "What is the antonym of 'अनुराग'?",
      options_hi: ["प्रेम", "विराग", "स्नेह", "राग"],
      options_en: ["प्रेम", "विराग", "स्नेह", "राग"],
      answer: 1,
      exp_hi: "'अनुराग' (प्रेम/लगाव) का विलोम 'विराग' होता है।",
      exp_en: "The opposite of 'अनुराग' (affection) is 'विराग' (detachment)."
    },
    {
      id: "M_HIN_24", section: "hindi",
      q_hi: "'उत्कृष्ट' शब्द का विलोम शब्द क्या है?",
      q_en: "What is the antonym of 'उत्कृष्ट'?",
      options_hi: ["श्रेष्ठ", "निकृष्ट", "उत्तम", "महान"],
      options_en: ["श्रेष्ठ", "निकृष्ट", "उत्तम", "महान"],
      answer: 1,
      exp_hi: "'उत्कृष्ट' (सर्वोत्तम) का विलोम 'निकृष्ट' (निम्न स्तर का) होता है।",
      exp_en: "The opposite of 'उत्कृष्ट' (excellent) is 'निकृष्ट' (inferior)."
    },
    {
      id: "M_HIN_25", section: "hindi",
      q_hi: "'जिसका कोई शत्रु न जन्मा हो' वाक्यांश के लिए एक शब्द है:",
      q_en: "One word for 'जिसका कोई शत्रु न जन्मा हो':",
      options_hi: ["अजातशत्रु", "अजेय", "अमर", "अनंत"],
      options_en: ["अजातशत्रु", "अजेय", "अमर", "अनंत"],
      answer: 0,
      exp_hi: "जिसका कोई शत्रु न पैदा हुआ हो उसे 'अजातशत्रु' कहते हैं।",
      exp_en: "'अजातशत्रु' means one who has no enemies."
    },
    {
      id: "M_HIN_26", section: "hindi",
      q_hi: "'पृथ्वी' का पर्यायवाची शब्द नहीं है:",
      q_en: "Which word is NOT a synonym of 'पृथ्वी' (Earth)?",
      options_hi: ["धरा", "वसुंधरा", "भूमि", "अंबर"],
      options_en: ["धरा", "वसुंधरा", "भूमि", "अंबर"],
      answer: 3,
      exp_hi: "'अंबर' आकाश का पर्यायवाची है, जबकि धरा, वसुंधरा और भूमि पृथ्वी के पर्यायवाची हैं।",
      exp_en: "'अंबर' means sky, not earth."
    },
    {
      id: "M_HIN_27", section: "hindi",
      q_hi: "'प्रतिदिन' शब्द में कौन सा उपसर्ग है?",
      q_en: "Which prefix is used in 'प्रतिदिन'?",
      options_hi: ["प्र", "प्रति", "दिन", "ति"],
      options_en: ["प्र", "प्रति", "दिन", "ति"],
      answer: 1,
      exp_hi: "'प्रति' + 'दिन' = प्रतिदिन (प्रत्येक दिन)।",
      exp_en: "The prefix is 'प्रति'."
    },
    {
      id: "M_HIN_28", section: "hindi",
      q_hi: "'मिठास' शब्द में कौन सा प्रत्यय है?",
      q_en: "Which suffix is used in 'मिठास'?",
      options_hi: ["मीठ", "आस", "ठास", "स"],
      options_en: ["मीठ", "आस", "ठास", "स"],
      answer: 1,
      exp_hi: "'मीठा' + 'आस' = मिठास।",
      exp_en: "The suffix is 'आस'."
    },
    {
      id: "M_HIN_29", section: "hindi",
      q_hi: "'गागर में सागर भरना' मुहावरे का अर्थ है:",
      q_en: "What does 'गागर में सागर भरना' mean?",
      options_hi: ["घड़े में पानी भरना", "थोड़े शब्दों में बहुत गहरी बात कहना", "असंभव काम छोड़ना", "बकवास करना"],
      options_en: ["Filling a pot", "Saying something profound in very few words", "Giving up", "Talking nonsense"],
      answer: 1,
      exp_hi: "कवि बिहारी को 'गागर में सागर भरने' वाला कवि कहा जाता है।",
      exp_en: "It means expressing vast meaning concisely."
    },
    {
      id: "M_HIN_30", section: "hindi",
      q_hi: "'संयुक्त वाक्य' की पहचान किस योजक शब्द से होती है?",
      q_en: "Which conjunction typically joins clauses in a compound sentence (संयुक्त वाक्य)?",
      options_hi: ["और, परंतु, लेकिन, इसलिए", "कि, जो, जिसे", "क्योंकि, यद्यपि", "इनमें से कोई नहीं"],
      options_en: ["और, परंतु, लेकिन, इसलिए", "कि, जो, जिसे", "क्योंकि, यद्यपि", "None"],
      answer: 0,
      exp_hi: "समान स्तर के दो स्वतंत्र उपवाक्यों को और, परंतु, लेकिन, या आदि से जोड़ा जाता है।",
      exp_en: "Coordinating conjunctions like और, परंतु, लेकिन form compound sentences."
    },
    {
      id: "M_HIN_31", section: "hindi",
      q_hi: "'वीर रस' का स्थायी भाव क्या होता है?",
      q_en: "What is the Sthayi Bhava of 'वीर रस'?",
      options_hi: ["रति", "उत्साह", "शोक", "भय"],
      options_en: ["रति", "उत्साह", "शोक", "भय"],
      answer: 1,
      exp_hi: "वीर रस का स्थायी भाव 'उत्साह' होता है।",
      exp_en: "The Sthayi Bhava of Veer Rasa is enthusiasm/courage (उत्साह)."
    },
    {
      id: "M_HIN_32", section: "hindi",
      q_hi: "'करुण रस' का स्थायी भाव क्या होता है?",
      q_en: "What is the Sthayi Bhava of 'करुण रस'?",
      options_hi: ["हास", "क्रोध", "शोक", "आश्चर्य"],
      options_en: ["हास", "क्रोध", "शोक", "आश्चर्य"],
      answer: 2,
      exp_hi: "करुण रस का स्थायी भाव 'शोक' होता है।",
      exp_en: "Karuna Rasa corresponds to grief/sorrow (शोक)."
    },
    {
      id: "M_HIN_33", section: "hindi",
      q_hi: "शुद्ध वर्तनी वाला शब्द चुनिए:",
      q_en: "Choose the correctly spelled word:",
      options_hi: ["उज्ज्वल", "उज्वल", "उज्जवल", "ऊज्वल"],
      options_en: ["उज्ज्वल", "उज्वल", "उज्जवल", "ऊज्वल"],
      answer: 0,
      exp_hi: "उत् + ज्वल = उज्ज्वल (दोनों 'ज' आधे होते हैं)।",
      exp_en: "The correct spelling is 'उज्ज्वल' (both ज are half)."
    },
    {
      id: "M_HIN_34", section: "hindi",
      q_hi: "'वाच्य' (Voice) कितने प्रकार के होते हैं?",
      q_en: "How many types of Voice (वाच्य) exist in Hindi grammar?",
      options_hi: ["2", "3", "4", "5"],
      options_en: ["2", "3", "4", "5"],
      answer: 1,
      exp_hi: "हिन्दी में 3 वाच्य हैं: कर्तृवाच्य, कर्मवाच्य और भाववाच्य।",
      exp_en: "Hindi has 3 voices: कर्तृवाच्य, कर्मवाच्य, and भाववाच्य."
    },
    {
      id: "M_HIN_35", section: "hindi",
      q_hi: "'मधुशाला' के प्रसिद्ध कवि कौन हैं?",
      q_en: "Who wrote 'मधुशाला'?",
      options_hi: ["हरिवंश राय बच्चन", "रामधारी सिंह दिनकर", "मैथिलीशरण गुप्त", "अज्ञेय"],
      options_en: ["Harivansh Rai Bachchan", "Ramdhari Singh Dinkar", "Maithili Sharan Gupt", "Agyeya"],
      answer: 0,
      exp_hi: "'मधुशाला' हरिवंश राय बच्चन की अत्यंत लोकप्रिय रचना है।",
      exp_en: "'Madhushala' was authored by Harivansh Rai Bachchan."
    },
    {
      id: "M_HIN_36", section: "hindi",
      q_hi: "'कबीर' किस काल के कवि माने जाते हैं?",
      q_en: "Kabir belongs to which era of Hindi literature?",
      options_hi: ["आदिकाल", "भक्तिकाल (निर्गुण शाखा)", "रीतिकाल", "आधुनिक काल"],
      options_en: ["Adikal", "Bhaktikal (Nirguna)", "Ritikal", "Modern Era"],
      answer: 1,
      exp_hi: "कबीरदास भक्तिकाल की निर्गुण ज्ञानाश्रयी शाखा के प्रमुख कवि हैं।",
      exp_en: "Kabir was a leading saint-poet of the Nirguna branch of Bhaktikal."
    },
    {
      id: "M_HIN_37", section: "hindi",
      q_hi: "भारतीय संविधान की किस अनुसूची में 22 भाषाओं को मान्यता दी गई है?",
      q_en: "Which Schedule of the Indian Constitution lists the 22 recognized languages?",
      options_hi: ["चौथी अनुसूची", "आठवीं अनुसूची", "दसवीं अनुसूची", "बारहवीं अनुसूची"],
      options_en: ["4th Schedule", "8th Schedule", "10th Schedule", "12th Schedule"],
      answer: 1,
      exp_hi: "संविधान की 8वीं अनुसूची में 22 भाषाएँ शामिल हैं।",
      exp_en: "The Eighth Schedule recognizes 22 scheduled languages."
    },
    {
      id: "M_HIN_38", section: "hindi",
      q_hi: "'निदानात्मक परीक्षण' (Diagnostic Test) किसके बाद किया जाता है / किसमें मदद करता है?",
      q_en: "What is the main role of a Diagnostic Test in language learning?",
      options_hi: [
        "बच्चे की कमजोरियों के कारण पहचानने में",
        "बच्चे को स्कूल से निकालने में",
        "केवल बोर्ड रैंक बनाने में",
        "लिखावट की गति नापने में"
      ],
      options_en: [
        "Identifying exact causes of learning gaps",
        "Expelling students",
        "Making board ranks only",
        "Measuring writing speed"
      ],
      answer: 0,
      exp_hi: "निदानात्मक परीक्षण से कठिनाइयों के मूल कारण जानकर उपचारात्मक शिक्षण किया जाता है।",
      exp_en: "Diagnostic tests pinpoint specific gaps before remedial teaching."
    },
    {
      id: "M_HIN_39", section: "hindi",
      q_hi: "'धूप' का पर्यायवाची शब्द है:",
      q_en: "Which word is a synonym of 'धूप' (Sunshine)?",
      options_hi: ["आतप", "छाया", "अंधकार", "निशा"],
      options_en: ["आतप", "छाया", "अंधकार", "निशा"],
      answer: 0,
      exp_hi: "'आतप' और 'घाम' धूप के पर्यायवाची शब्द हैं।",
      exp_en: "'आतप' means sunshine."
    },
    {
      id: "M_HIN_40", section: "hindi",
      q_hi: "'जहाँ पहुँचना कठिन हो' वाक्यांश के लिए एक शब्द है:",
      q_en: "One word for 'जहाँ पहुँचना कठिन हो':",
      options_hi: ["सुगम", "दुर्गम", "सरल", "स्पष्ट"],
      options_en: ["सुगम", "दुर्गम", "सरल", "स्पष्ट"],
      answer: 1,
      exp_hi: "कठिन पहुँच वाले स्थान को 'दुर्गम' कहते हैं।",
      exp_en: "'दुर्गम' means inaccessible or difficult to reach."
    },

    // ==================== ENGLISH EXTRA (30: 11–40) ====================
    {
      id: "M_ENG_11", section: "english",
      q_hi: "Change to Passive: 'They are building a bridge.'",
      q_en: "Change to Passive Voice: 'They are building a bridge.'",
      options_hi: [
        "A bridge is built by them.",
        "A bridge is being built by them.",
        "A bridge was being built by them.",
        "A bridge has built by them."
      ],
      options_en: [
        "A bridge is built by them.",
        "A bridge is being built by them.",
        "A bridge was being built by them.",
        "A bridge has built by them."
      ],
      answer: 1,
      exp_hi: "Present Continuous passive: is/am/are + being + V3।",
      exp_en: "Present continuous passive uses 'is being built'."
    },
    {
      id: "M_ENG_12", section: "english",
      q_hi: "Identify the figure of speech: 'She is as brave as a lion.'",
      q_en: "Identify the figure of speech: 'She is as brave as a lion.'",
      options_hi: ["Simile", "Metaphor", "Personification", "Irony"],
      options_en: ["Simile", "Metaphor", "Personification", "Irony"],
      answer: 0,
      exp_hi: "'as...as' या 'like' से तुलना करने पर Simile (उपमा) होता है।",
      exp_en: "Comparisons using 'as' or 'like' are Similes."
    },
    {
      id: "M_ENG_13", section: "english",
      q_hi: "Identify the figure of speech: 'The wind whispered through the trees.'",
      q_en: "Identify the figure of speech: 'The wind whispered through the trees.'",
      options_hi: ["Simile", "Personification", "Hyperbole", "Oxymoron"],
      options_en: ["Simile", "Personification", "Hyperbole", "Oxymoron"],
      answer: 1,
      exp_hi: "निर्जीव हवा को मानवीय गुण (फुसफुसाना) देने से यह Personification (मानवीकरण) है।",
      exp_en: "Giving human traits to wind is Personification."
    },
    {
      id: "M_ENG_14", section: "english",
      q_hi: "One word substitution: 'A person who speaks many languages':",
      q_en: "One word substitution: 'A person who speaks many languages':",
      options_hi: ["Polyglot", "Illiterate", "Novice", "Monologue"],
      options_en: ["Polyglot", "Illiterate", "Novice", "Monologue"],
      answer: 0,
      exp_hi: "कई भाषाएँ बोलने वाला व्यक्ति Polyglot (बहुभाषी) कहलाता है।",
      exp_en: "A polyglot knows and speaks several languages."
    },
    {
      id: "M_ENG_15", section: "english",
      q_hi: "Choose the meaning of the idiom 'Break the ice':",
      q_en: "Choose the meaning of the idiom 'Break the ice':",
      options_hi: ["Start a friendly conversation in a tense group", "Break a glass", "Quit a job", "Travel north"],
      options_en: ["Start a friendly conversation in a tense group", "Break a glass", "Quit a job", "Travel north"],
      answer: 0,
      exp_hi: "'Break the ice' का अर्थ झिझक या चुप्पी तोड़कर बातचीत शुरू करना है।",
      exp_en: "It means easing awkwardness and initiating conversation."
    },
    {
      id: "M_ENG_16", section: "english",
      q_hi: "Choose the correct question tag: She is a doctor, ___?",
      q_en: "Choose the correct question tag: She is a doctor, ___?",
      options_hi: ["is she", "isn't she", "doesn't she", "wasn't she"],
      options_en: ["is she", "isn't she", "doesn't she", "wasn't she"],
      answer: 1,
      exp_hi: "सकारात्मक वाक्य के साथ नकारात्मक tag ('isn't she?') आता है।",
      exp_en: "A positive statement with 'is' takes the negative tag 'isn't she?'."
    },
    {
      id: "M_ENG_17", section: "english",
      q_hi: "Choose the correctly spelled word:",
      q_en: "Choose the correctly spelled word:",
      options_hi: ["Occured", "Occurred", "Ocurred", "Occurrd"],
      options_en: ["Occured", "Occurred", "Ocurred", "Occurrd"],
      answer: 1,
      exp_hi: "सही वर्तनी 'Occurred' (double c, double r) है।",
      exp_en: "The correct spelling is 'Occurred'."
    },
    {
      id: "M_ENG_18", section: "english",
      q_hi: "Choose the synonym of 'Abundant':",
      q_en: "Choose the synonym of 'Abundant':",
      options_hi: ["Scarce", "Plentiful", "Empty", "Tiny"],
      options_en: ["Scarce", "Plentiful", "Empty", "Tiny"],
      answer: 1,
      exp_hi: "'Abundant' और 'Plentiful' दोनों का अर्थ प्रचुर मात्रा में होता है।",
      exp_en: "'Plentiful' means existing in large quantities, like 'Abundant'."
    },
    {
      id: "M_ENG_19", section: "english",
      q_hi: "Choose the antonym of 'Generous':",
      q_en: "Choose the antonym of 'Generous':",
      options_hi: ["Kind", "Helpful", "Selfish", "Noble"],
      options_en: ["Kind", "Helpful", "Selfish", "Noble"],
      answer: 2,
      exp_hi: "'Generous' (उदार) का विलोम 'Selfish' (स्वार्थी) है।",
      exp_en: "The opposite of 'Generous' is 'Selfish'."
    },
    {
      id: "M_ENG_20", section: "english",
      q_hi: "Fill in the blank: Neither Ravi nor his friends ___ present today.",
      q_en: "Fill in the blank: Neither Ravi nor his friends ___ present today.",
      options_hi: ["is", "are", "was", "has"],
      options_en: ["is", "are", "was", "has"],
      answer: 1,
      exp_hi: "'Neither...nor' में क्रिया निकटतम कर्ता ('friends' — बहुवचन) के अनुसार आती है: 'are'।",
      exp_en: "With 'neither...nor', the verb agrees with the nearer subject ('friends' → 'are')."
    },
    {
      id: "M_ENG_21", section: "english",
      q_hi: "Choose the correct indirect form: He said to me, 'Where do you live?'",
      q_en: "Choose the correct indirect speech: He said to me, 'Where do you live?'",
      options_hi: [
        "He asked me where I lived.",
        "He asked me where did I live.",
        "He said where I live.",
        "He told me where you live."
      ],
      options_en: [
        "He asked me where I lived.",
        "He asked me where did I live.",
        "He said where I live.",
        "He told me where you live."
      ],
      answer: 0,
      exp_hi: "Indirect question में सहायक क्रिया का उलट क्रम नहीं रहता: 'where I lived'।",
      exp_en: "Indirect questions use statement word order and shift tense back: 'where I lived'."
    },
    {
      id: "M_ENG_22", section: "english",
      q_hi: "Which tense is used in: 'She has finished her homework.'?",
      q_en: "Identify the tense: 'She has finished her homework.'",
      options_hi: ["Simple Past", "Present Perfect", "Past Perfect", "Present Continuous"],
      options_en: ["Simple Past", "Present Perfect", "Past Perfect", "Present Continuous"],
      answer: 1,
      exp_hi: "has/have + V3 = Present Perfect Tense।",
      exp_en: "has/have + past participle indicates Present Perfect Tense."
    },
    {
      id: "M_ENG_23", section: "english",
      q_hi: "Choose the correct preposition: I am afraid ___ snakes.",
      q_en: "Choose the correct preposition: I am afraid ___ snakes.",
      options_hi: ["from", "of", "by", "at"],
      options_en: ["from", "of", "by", "at"],
      answer: 1,
      exp_hi: "'afraid' के साथ 'of' का प्रयोग होता है।",
      exp_en: "We always say 'afraid of'."
    },
    {
      id: "M_ENG_24", section: "english",
      q_hi: "Choose the correct preposition: The train arrived ___ the station on time.",
      q_en: "Choose the correct preposition: The train arrived ___ the station on time.",
      options_hi: ["at", "to", "on", "into"],
      options_en: ["at", "to", "on", "into"],
      answer: 0,
      exp_hi: "छोटे स्थान/स्टेशन पर पहुँचने के लिए 'arrived at' का प्रयोग होता है।",
      exp_en: "'arrived at' is used for specific points like stations."
    },
    {
      id: "M_ENG_25", section: "english",
      q_hi: "What is 'Extensive Reading'?",
      q_en: "What is the purpose of 'Extensive Reading'?",
      options_hi: [
        "Reading long texts for pleasure and general understanding",
        "Memorizing every grammar rule",
        "Checking spelling word by word",
        "Reading aloud only"
      ],
      options_en: [
        "Reading long texts for pleasure and general understanding",
        "Memorizing every grammar rule",
        "Checking spelling word by word",
        "Reading aloud only"
      ],
      answer: 0,
      exp_hi: "Extensive Reading आनंद और समग्र प्रवाह (fluency) बढ़ाने के लिए की जाती है।",
      exp_en: "Extensive reading develops fluency and enjoyment over larger texts."
    },
    {
      id: "M_ENG_26", section: "english",
      q_hi: "Choose the meaning of the idiom 'A piece of cake':",
      q_en: "What does the idiom 'A piece of cake' mean?",
      options_hi: ["Very difficult", "Very easy", "Very expensive", "Very tasty"],
      options_en: ["Very difficult", "Very easy", "Very expensive", "Very tasty"],
      answer: 1,
      exp_hi: "'A piece of cake' का अर्थ बहुत आसान कार्य होता है।",
      exp_en: "It refers to a task that is very easy to accomplish."
    },
    {
      id: "M_ENG_27", section: "english",
      q_hi: "Choose the correct word: He prefers tea ___ coffee.",
      q_en: "Fill in the blank: He prefers tea ___ coffee.",
      options_hi: ["than", "to", "from", "over than"],
      options_en: ["than", "to", "from", "over than"],
      answer: 1,
      exp_hi: "'prefer' के साथ तुलना में हमेशा 'to' आता है ('than' नहीं)।",
      exp_en: "'prefer' is followed by 'to', not 'than'."
    },
    {
      id: "M_ENG_28", section: "english",
      q_hi: "What is a 'Diphthong' in English phonetics?",
      q_en: "What is a 'Diphthong' in English phonetics?",
      options_hi: ["A single consonant", "A combination of two vowel sounds in one syllable", "A silent letter", "A punctuation mark"],
      options_en: ["A single consonant", "A combination of two vowel sounds in one syllable", "A silent letter", "A punctuation mark"],
      answer: 1,
      exp_hi: "Diphthong एक ही शब्दांश में दो स्वर ध्वनियों का संयुक्त उच्चारण है (जैसे coin, boy)।",
      exp_en: "A diphthong glides from one vowel sound to another within a single syllable."
    },
    {
      id: "M_ENG_29", section: "english",
      q_hi: "One word substitution: 'A life history written by oneself':",
      q_en: "One word for 'A life history written by oneself':",
      options_hi: ["Biography", "Autobiography", "Novel", "Essay"],
      options_en: ["Biography", "Autobiography", "Novel", "Essay"],
      answer: 1,
      exp_hi: "स्वयं लिखी जीवन-कथा को Autobiography (आत्मकथा) कहते हैं।",
      exp_en: "An autobiography is written by the person themselves."
    },
    {
      id: "M_ENG_30", section: "english",
      q_hi: "Identify the clause type: 'Although it rained, we played cricket.'",
      q_en: "What kind of sentence is 'Although it rained, we played cricket.'?",
      options_hi: ["Simple sentence", "Compound sentence", "Complex sentence", "Imperative sentence"],
      options_en: ["Simple sentence", "Compound sentence", "Complex sentence", "Imperative sentence"],
      answer: 2,
      exp_hi: "इसमें एक आश्रित उपवाक्य ('Although it rained') और एक मुख्य उपवाक्य है, अतः यह Complex sentence है।",
      exp_en: "A main clause plus a subordinate clause ('Although...') makes a complex sentence."
    },
    {
      id: "M_ENG_31", section: "english",
      q_hi: "Choose the synonym of 'Diligent':",
      q_en: "Choose the synonym of 'Diligent':",
      options_hi: ["Lazy", "Hardworking", "Careless", "Foolish"],
      options_en: ["Lazy", "Hardworking", "Careless", "Foolish"],
      answer: 1,
      exp_hi: "'Diligent' का अर्थ परिश्रमी (Hardworking) होता है।",
      exp_en: "'Diligent' means hardworking and careful."
    },
    {
      id: "M_ENG_32", section: "english",
      q_hi: "Choose the antonym of 'Optimistic':",
      q_en: "Choose the antonym of 'Optimistic':",
      options_hi: ["Hopeful", "Positive", "Pessimistic", "Cheerful"],
      options_en: ["Hopeful", "Positive", "Pessimistic", "Cheerful"],
      answer: 2,
      exp_hi: "'Optimistic' (आशावादी) का विलोम 'Pessimistic' (निराशावादी) है।",
      exp_en: "The opposite of 'Optimistic' is 'Pessimistic'."
    },
    {
      id: "M_ENG_33", section: "english",
      q_hi: "Which word is correctly spelled?",
      q_en: "Choose the correctly spelled word:",
      options_hi: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"],
      options_en: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"],
      answer: 1,
      exp_hi: "सही वर्तनी 'Accommodation' (double c, double m) है।",
      exp_en: "Correct spelling: 'Accommodation'."
    },
    {
      id: "M_ENG_34", section: "english",
      q_hi: "Identify the error-free conditional: 'If I ___ rich, I would help the poor.'",
      q_en: "Complete the conditional: 'If I ___ rich, I would help the poor.'",
      options_hi: ["am", "was", "were", "will be"],
      options_en: ["am", "was", "were", "will be"],
      answer: 2,
      exp_hi: "काल्पनिक स्थिति (Second Conditional) में 'If I were...' का प्रयोग होता है।",
      exp_en: "Imaginary/unreal present conditions formally use 'were': 'If I were rich...'."
    },
    {
      id: "M_ENG_35", section: "english",
      q_hi: "Choose the correct passive: 'Close the door.'",
      q_en: "Change to Passive: 'Close the door.'",
      options_hi: ["The door closed.", "Let the door be closed.", "Door is close.", "You closed the door."],
      options_en: ["The door closed.", "Let the door be closed.", "Door is close.", "You closed the door."],
      answer: 1,
      exp_hi: "Imperative वाक्य का passive: Let + Object + be + V3।",
      exp_en: "Imperative passive structure: 'Let the door be closed.'."
    },
    {
      id: "M_ENG_36", section: "english",
      q_hi: "What is a 'Homophone'?",
      q_en: "What are 'Homophones'?",
      options_hi: [
        "Words that sound the same but differ in meaning/spelling (e.g., sea/see)",
        "Words with opposite meanings",
        "Words with same spelling only",
        "Rhyming sentences"
      ],
      options_en: [
        "Words that sound the same but differ in meaning/spelling (e.g., sea/see)",
        "Words with opposite meanings",
        "Words with same spelling only",
        "Rhyming sentences"
      ],
      answer: 0,
      exp_hi: "समान उच्चारण लेकिन भिन्न अर्थ/वर्तनी वाले शब्द (जैसे write/right, sea/see) homophones कहलाते हैं।",
      exp_en: "Homophones share pronunciation but differ in spelling or meaning."
    },
    {
      id: "M_ENG_37", section: "english",
      q_hi: "Choose the correct modal: You ___ obey traffic rules.",
      q_en: "Choose the appropriate modal: You ___ obey traffic rules.",
      options_hi: ["must", "might", "could", "dare"],
      options_en: ["must", "might", "could", "dare"],
      answer: 0,
      exp_hi: "अनिवार्य कर्तव्य या नियम के लिए 'must' प्रयुक्त होता है।",
      exp_en: "'must' expresses strong obligation."
    },
    {
      id: "M_ENG_38", section: "english",
      q_hi: "Choose the meaning of 'To call it a day':",
      q_en: "What does 'To call it a day' mean?",
      options_hi: ["To stop working for the day", "To start early morning", "To shout loudly", "To cancel a holiday"],
      options_en: ["To stop working for the day", "To start early morning", "To shout loudly", "To cancel a holiday"],
      answer: 0,
      exp_hi: "'call it a day' का अर्थ दिन भर का काम समाप्त करना होता है।",
      exp_en: "It means deciding to finish working for the rest of the day."
    },
    {
      id: "M_ENG_39", section: "english",
      q_hi: "In CLT (Communicative Language Teaching), the teacher mainly acts as a:",
      q_en: "In Communicative Language Teaching, the teacher acts primarily as a:",
      options_hi: ["Facilitator", "Strict dictator", "Silent observer only", "Translator only"],
      options_en: ["Facilitator", "Strict dictator", "Silent observer only", "Translator only"],
      answer: 0,
      exp_hi: "CLT में शिक्षक सुगमकर्ता (Facilitator) के रूप में संवाद के अवसर देता है।",
      exp_en: "In CLT, the teacher facilitates interactive communication."
    },
    {
      id: "M_ENG_40", section: "english",
      q_hi: "Identify the gerund in: 'Swimming is a good exercise.'",
      q_en: "Identify the gerund in: 'Swimming is a good exercise.'",
      options_hi: ["Swimming", "is", "good", "exercise"],
      options_en: ["Swimming", "is", "good", "exercise"],
      answer: 0,
      exp_hi: "जब V-ing संज्ञा (noun/subject) का कार्य करे, तो उसे gerund कहते हैं।",
      exp_en: "'Swimming' acts as a noun subject, so it is a gerund."
    },

    // ==================== MATHS & SCIENCE EXTRA (30: 11–40) ====================
    {
      id: "M_MS_11", section: "mathsci",
      q_hi: "यदि 5x - 7 = 18 है, तो x का मान होगा:",
      q_en: "If 5x - 7 = 18, what is the value of x?",
      options_hi: ["3", "4", "5", "6"],
      options_en: ["3", "4", "5", "6"],
      answer: 2,
      exp_hi: "5x = 18 + 7 = 25 ⇒ x = 5।",
      exp_en: "5x = 25 ⇒ x = 5."
    },
    {
      id: "M_MS_12", section: "mathsci",
      q_hi: "(a + b)² का विस्तार क्या होता है?",
      q_en: "What is the expansion of (a + b)²?",
      options_hi: ["a² + b²", "a² + 2ab + b²", "a² - 2ab + b²", "a² + ab + b²"],
      options_en: ["a² + b²", "a² + 2ab + b²", "a² - 2ab + b²", "a² + ab + b²"],
      answer: 1,
      exp_hi: "बीजगणितीय सर्वसमिका: (a + b)² = a² + 2ab + b²।",
      exp_en: "(a + b)² = a² + 2ab + b²."
    },
    {
      id: "M_MS_13", section: "mathsci",
      q_hi: "एक वृत्त की त्रिज्या 7 सेमी है। इसका क्षेत्रफल (π = 22/7) कितना होगा?",
      q_en: "The radius of a circle is 7 cm. What is its area (π = 22/7)?",
      options_hi: ["44 वर्ग सेमी", "144 वर्ग सेमी", "154 वर्ग सेमी", "164 वर्ग सेमी"],
      options_en: ["44 sq cm", "144 sq cm", "154 sq cm", "164 sq cm"],
      answer: 2,
      exp_hi: "πr² = (22/7) × 7 × 7 = 154 वर्ग सेमी।",
      exp_en: "Area = (22/7) × 7 × 7 = 154 sq cm."
    },
    {
      id: "M_MS_14", section: "mathsci",
      q_hi: "2³ × 2⁴ का मान क्या होगा?",
      q_en: "What is the value of 2³ × 2⁴?",
      options_hi: ["2⁷", "2¹²", "4⁷", "2¹"],
      options_en: ["2⁷", "2¹²", "4⁷", "2¹"],
      answer: 0,
      exp_hi: "समान आधार होने पर घात जुड़ती हैं: aᵐ × aⁿ = aᵐ⁺ⁿ ⇒ 2³⁺⁴ = 2⁷।",
      exp_en: "Adding exponents with the same base gives 2⁷."
    },
    {
      id: "M_MS_15", section: "mathsci",
      q_hi: "एक पासे को फेंकने पर सम संख्या (Even number) आने की प्रायिकता क्या होगी?",
      q_en: "What is the probability of rolling an even number on a fair die?",
      options_hi: ["1/6", "1/3", "1/2", "2/3"],
      options_en: ["1/6", "1/3", "1/2", "2/3"],
      answer: 2,
      exp_hi: "सम संख्याएँ {2, 4, 6} = 3; कुल परिणाम = 6; प्रायिकता = 3/6 = 1/2।",
      exp_en: "3 favorable outcomes (2, 4, 6) out of 6 = 1/2."
    },
    {
      id: "M_MS_16", section: "mathsci",
      q_hi: "किसी भी संख्या की घात शून्य (a⁰, जहाँ a ≠ 0) का मान होता है:",
      q_en: "For any non-zero number a, what is a⁰?",
      options_hi: ["0", "1", "a", "-1"],
      options_en: ["0", "1", "a", "-1"],
      answer: 1,
      exp_hi: "घातांक के नियम के अनुसार किसी भी अशून्य संख्या की घात 0 बराबर 1 होती है।",
      exp_en: "Any non-zero number raised to the power 0 equals 1."
    },
    {
      id: "M_MS_17", section: "mathsci",
      q_hi: "संख्याओं 2, 5, 7, 9, 12 की माध्यिका (Median) क्या है?",
      q_en: "What is the median of 2, 5, 7, 9, 12?",
      options_hi: ["5", "7", "8", "9"],
      options_en: ["5", "7", "8", "9"],
      answer: 1,
      exp_hi: "आरोही क्रम में बीच की (तीसरी) संख्या 7 है।",
      exp_en: "The middle value of the sorted list is 7."
    },
    {
      id: "M_MS_18", section: "mathsci",
      q_hi: "एक बेलन (Cylinder) का आयतन सूत्र क्या है?",
      q_en: "What is the volume formula of a cylinder?",
      options_hi: ["2πrh", "πr²h", "(1/3)πr²h", "4πr²"],
      options_en: ["2πrh", "πr²h", "(1/3)πr²h", "4πr²"],
      answer: 1,
      exp_hi: "बेलन का आयतन = आधार का क्षेत्रफल × ऊँचाई = πr²h।",
      exp_en: "Volume of a cylinder = πr²h."
    },
    {
      id: "M_MS_19", section: "mathsci",
      q_hi: "यदि A:B = 2:3 और total = ₹500 है, तो A का हिस्सा कितना होगा?",
      q_en: "If A:B = 2:3 and total amount is ₹500, what is A's share?",
      options_hi: ["₹150", "₹200", "₹250", "₹300"],
      options_en: ["₹150", "₹200", "₹250", "₹300"],
      answer: 1,
      exp_hi: "A का हिस्सा = (2/5) × 500 = ₹200।",
      exp_en: "A's share = (2/5) × 500 = ₹200."
    },
    {
      id: "M_MS_20", section: "mathsci",
      q_hi: "दो संपूरक कोणों (Supplementary Angles) का योग कितना होता है?",
      q_en: "What is the sum of two supplementary angles?",
      options_hi: ["90°", "180°", "270°", "360°"],
      options_en: ["90°", "180°", "270°", "360°"],
      answer: 1,
      exp_hi: "संपूरक कोणों का योग 180° और पूरक कोणों का योग 90° होता है।",
      exp_en: "Supplementary angles add up to 180°."
    },
    {
      id: "M_MS_21", section: "mathsci",
      q_hi: "प्रकाश की चाल निर्वात (Vacuum) में लगभग कितनी होती है?",
      q_en: "What is the approximate speed of light in a vacuum?",
      options_hi: ["3 × 10⁵ m/s", "3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10¹⁰ m/s"],
      options_en: ["3 × 10⁵ m/s", "3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10¹⁰ m/s"],
      answer: 1,
      exp_hi: "निर्वात में प्रकाश की चाल लगभग 3 × 10⁸ मीटर/सेकंड होती है।",
      exp_en: "Light travels at approximately 3 × 10⁸ m/s in vacuum."
    },
    {
      id: "M_MS_22", section: "mathsci",
      q_hi: "ध्वनि तरंगें किस माध्यम में गमन नहीं कर सकतीं?",
      q_en: "Sound waves cannot travel through:",
      options_hi: ["ठोस", "द्रव", "गैस", "निर्वात (Vacuum)"],
      options_en: ["Solids", "Liquids", "Gases", "Vacuum"],
      answer: 3,
      exp_hi: "ध्वनि यांत्रिक तरंग है, इसे चलने के लिए माध्यम चाहिए, अतः यह निर्वात में नहीं चल सकती।",
      exp_en: "Sound requires a medium and cannot travel through a vacuum."
    },
    {
      id: "M_MS_23", section: "mathsci",
      q_hi: "मानव हृदय में कितने कक्ष (Chambers) होते हैं?",
      q_en: "How many chambers does the human heart have?",
      options_hi: ["2", "3", "4", "5"],
      options_en: ["2", "3", "4", "5"],
      answer: 2,
      exp_hi: "मानव हृदय में 4 कक्ष होते हैं: 2 आलिंद (Atria) और 2 निलय (Ventricles)।",
      exp_en: "The human heart has 4 chambers: two atria and two ventricles."
    },
    {
      id: "M_MS_24", section: "mathsci",
      q_hi: "ओम के नियम (Ohm's Law) का सही सूत्र क्या है?",
      q_en: "Which formula represents Ohm's Law?",
      options_hi: ["V = I / R", "V = I × R", "I = V × R", "R = V × I"],
      options_en: ["V = I / R", "V = I × R", "I = V × R", "R = V × I"],
      answer: 1,
      exp_hi: "ओम का नियम: V = IR (विभवांतर = धारा × प्रतिरोध)।",
      exp_en: "Ohm's Law states V = I × R."
    },
    {
      id: "M_MS_25", section: "mathsci",
      q_hi: "विद्युत धारा (Electric Current) का SI मात्रक क्या है?",
      q_en: "What is the SI unit of Electric Current?",
      options_hi: ["वोल्ट", "एम्पीयर (Ampere)", "ओम", "वाट"],
      options_en: ["Volt", "Ampere", "Ohm", "Watt"],
      answer: 1,
      exp_hi: "विद्युत धारा का SI मात्रक एम्पीयर (A) है।",
      exp_en: "The SI unit of electric current is the Ampere (A)."
    },
    {
      id: "M_MS_26", section: "mathsci",
      q_hi: "कौन सा दर्पण वाहनों के साइड मिरर (रियर-व्यू) में उपयोग किया जाता है?",
      q_en: "Which mirror is used as a rear-view mirror in vehicles?",
      options_hi: ["अवतल दर्पण", "उत्तल दर्पण (Convex)", "समतल दर्पण", "कोई नहीं"],
      options_en: ["Concave mirror", "Convex mirror", "Plane mirror", "None"],
      answer: 1,
      exp_hi: "उत्तल दर्पण सीधा, छोटा और व्यापक दृष्टि-क्षेत्र वाला प्रतिबिंब बनाता है।",
      exp_en: "Convex mirrors provide a wider field of view and erect diminished images."
    },
    {
      id: "M_MS_27", section: "mathsci",
      q_hi: "निम्न में से कौन सी धातु कमरे के तापमान पर द्रव अवस्था में होती है?",
      q_en: "Which metal is liquid at room temperature?",
      options_hi: ["लोहा", "सोना", "पारा (Mercury)", "ताँबा"],
      options_en: ["Iron", "Gold", "Mercury", "Copper"],
      answer: 2,
      exp_hi: "पारा (Hg) एकमात्र धातु है जो सामान्य तापमान पर द्रव अवस्था में रहती है।",
      exp_en: "Mercury (Hg) is the only metal liquid at room temperature."
    },
    {
      id: "M_MS_28", section: "mathsci",
      q_hi: "पौधों में जल एवं खनिजों का परिवहन कौन सा ऊतक करता है?",
      q_en: "Which plant tissue transports water and minerals from roots to leaves?",
      options_hi: ["फ्लोएम", "जाइलम (Xylem)", "पैरेनकाइमा", "क्लोरेनकाइमा"],
      options_en: ["Phloem", "Xylem", "Parenchyma", "Chlorenchyma"],
      answer: 1,
      exp_hi: "जाइलम जल/खनिज ऊपर ले जाता है, जबकि फ्लोएम भोजन का परिवहन करता है।",
      exp_en: "Xylem conducts water and minerals upward; phloem transports food."
    },
    {
      id: "M_MS_29", section: "mathsci",
      q_hi: "अम्लीय विलयन (Acidic Solution) नीले लिटमस पत्र को किस रंग में बदल देता है?",
      q_en: "An acidic solution turns blue litmus paper:",
      options_hi: ["हरा", "लाल", "पीला", "काला"],
      options_en: ["Green", "Red", "Yellow", "Black"],
      answer: 1,
      exp_hi: "अम्ल नीले लिटमस को लाल कर देता है (Acid → Red)।",
      exp_en: "Acids turn blue litmus paper red."
    },
    {
      id: "M_MS_30", section: "mathsci",
      q_hi: "खाने के सोडे (Baking Soda) का रासायनिक नाम क्या है?",
      q_en: "What is the chemical name of Baking Soda?",
      options_hi: ["सोडियम क्लोराइड", "सोडियम बाइकार्बोनेट (NaHCO₃)", "कैल्शियम कार्बोनेट", "सोडियम हाइड्रॉक्साइड"],
      options_en: ["Sodium chloride", "Sodium bicarbonate (NaHCO₃)", "Calcium carbonate", "Sodium hydroxide"],
      answer: 1,
      exp_hi: "बेकिंग सोडा का सूत्र NaHCO₃ है।",
      exp_en: "Baking soda is sodium bicarbonate (NaHCO₃)."
    },
    {
      id: "M_MS_31", section: "mathsci",
      q_hi: "कार्य (Work) और ऊर्जा (Energy) का SI मात्रक क्या है?",
      q_en: "What is the SI unit of Work and Energy?",
      options_hi: ["न्यूटन", "जूल (Joule)", "पास्कल", "वाट"],
      options_en: ["Newton", "Joule", "Pascal", "Watt"],
      answer: 1,
      exp_hi: "कार्य एवं ऊर्जा दोनों का SI मात्रक जूल (J) है।",
      exp_en: "The SI unit for both work and energy is the Joule (J)."
    },
    {
      id: "M_MS_32", section: "mathsci",
      q_hi: "रक्त समूह की खोज किस वैज्ञानिक ने की थी?",
      q_en: "Who discovered the ABO blood group system?",
      options_hi: ["कार्ल लैंडस्टीनर", "लुई पाश्चर", "एडवर्ड जेनर", "मेंडल"],
      options_en: ["Karl Landsteiner", "Louis Pasteur", "Edward Jenner", "Mendel"],
      answer: 0,
      exp_hi: "कार्ल लैंडस्टीनर ने ABO रक्त समूह प्रणाली की खोज की।",
      exp_en: "Karl Landsteiner discovered the ABO blood groups."
    },
    {
      id: "M_MS_33", section: "mathsci",
      q_hi: "आनुवंशिकी का जनक (Father of Genetics) किसे कहा जाता है?",
      q_en: "Who is known as the Father of Genetics?",
      options_hi: ["चार्ल्स डार्विन", "ग्रेगर जॉन मेंडल", "रॉबर्ट हुक", "न्यूटन"],
      options_en: ["Charles Darwin", "Gregor Johann Mendel", "Robert Hooke", "Newton"],
      answer: 1,
      exp_hi: "मटर के पौधों पर प्रयोग के लिए मेंडल को आनुवंशिकी का जनक कहते हैं।",
      exp_en: "Gregor Mendel is the Father of Genetics."
    },
    {
      id: "M_MS_34", section: "mathsci",
      q_hi: "कोशिका की खोज 1665 में किसने की थी?",
      q_en: "Who discovered the cell in 1665?",
      options_hi: ["रॉबर्ट हुक", "रॉबर्ट ब्राउन", "ल्यूवेनहॉक", "डार्विन"],
      options_en: ["Robert Hooke", "Robert Brown", "Leeuwenhoek", "Darwin"],
      answer: 0,
      exp_hi: "रॉबर्ट हुक ने कॉर्क के पतले टुकड़े में कोशिकाओं का अवलोकन किया था।",
      exp_en: "Robert Hooke first observed and named cells in 1665."
    },
    {
      id: "M_MS_35", section: "mathsci",
      q_hi: "निम्न में से कौन सा 'अदिश राशि' (Scalar Quantity) का उदाहरण है?",
      q_en: "Which of the following is a scalar quantity?",
      options_hi: ["वेग", "बल", "चाल (Speed)", "त्वरण"],
      options_en: ["Velocity", "Force", "Speed", "Acceleration"],
      answer: 2,
      exp_hi: "चाल (Speed) में केवल परिमाण होता है, दिशा नहीं; इसलिए यह अदिश राशि है।",
      exp_en: "Speed has magnitude only and no direction."
    },
    {
      id: "M_MS_36", section: "mathsci",
      q_hi: "चेचक (Smallpox) के टीके की खोज किसने की?",
      q_en: "Who discovered the smallpox vaccine?",
      options_hi: ["एडवर्ड जेनर", "लुई पाश्चर", "अलेक्जेंडर फ्लेमिंग", "रॉबर्ट कोच"],
      options_en: ["Edward Jenner", "Louis Pasteur", "Alexander Fleming", "Robert Koch"],
      answer: 0,
      exp_hi: "एडवर्ड जेनर ने 1796 में चेचक का पहला टीका विकसित किया।",
      exp_en: "Edward Jenner developed the smallpox vaccine."
    },
    {
      id: "M_MS_37", section: "mathsci",
      q_hi: "पेनिसिलिन की खोज किस वैज्ञानिक ने की?",
      q_en: "Who discovered Penicillin?",
      options_hi: ["अलेक्जेंडर फ्लेमिंग", "एडवर्ड जेनर", "मैडम क्यूरी", "गैलीलियो"],
      options_en: ["Alexander Fleming", "Edward Jenner", "Marie Curie", "Galileo"],
      answer: 0,
      exp_hi: "1928 में अलेक्जेंडर फ्लेमिंग ने पहली एंटीबायोटिक पेनिसिलिन की खोज की।",
      exp_en: "Alexander Fleming discovered penicillin in 1928."
    },
    {
      id: "M_MS_38", section: "mathsci",
      q_hi: "मनुष्य के शरीर की सबसे बड़ी ग्रंथि कौन सी है?",
      q_en: "Which is the largest gland in the human body?",
      options_hi: ["अग्न्याशय", "यकृत (Liver)", "पीयूष ग्रंथि", "थायरॉयड"],
      options_en: ["Pancreas", "Liver", "Pituitary", "Thyroid"],
      answer: 1,
      exp_hi: "यकृत (Liver) शरीर की सबसे बड़ी ग्रंथि है जो पित्त रस स्रावित करती है।",
      exp_en: "The liver is the largest gland in the human body."
    },
    {
      id: "M_MS_39", section: "mathsci",
      q_hi: "यदि 12 मज़दूर किसी कार्य को 5 दिन में पूरा करते हैं, तो 10 मज़दूर कितने दिन में करेंगे?",
      q_en: "If 12 workers finish a job in 5 days, how many days will 10 workers take?",
      options_hi: ["4 दिन", "6 दिन", "8 दिन", "10 दिन"],
      options_en: ["4 days", "6 days", "8 days", "10 days"],
      answer: 1,
      exp_hi: "कुल कार्य = 12 × 5 = 60; अतः 10 मज़दूरों को लगेंगे 60 ÷ 10 = 6 दिन।",
      exp_en: "Inverse proportion: (12 × 5) ÷ 10 = 6 days."
    },
    {
      id: "M_MS_40", section: "mathsci",
      q_hi: "वायुदाब (Atmospheric Pressure) मापने के लिए किस यंत्र का उपयोग किया जाता है?",
      q_en: "Which instrument measures atmospheric pressure?",
      options_hi: ["थर्मामीटर", "बैरोमीटर (Barometer)", "लैक्टोमीटर", "अमीटर"],
      options_en: ["Thermometer", "Barometer", "Lactometer", "Ammeter"],
      answer: 1,
      exp_hi: "वायुमंडलीय दाब को बैरोमीटर से मापा जाता है।",
      exp_en: "A barometer is used to measure atmospheric pressure."
    },

    // ==================== SOCIAL STUDIES EXTRA (30: 11–40) ====================
    {
      id: "M_SST_11", section: "sst",
      q_hi: "भारतीय संविधान का जनक (प्रारूप समिति के अध्यक्ष) किसे कहा जाता है?",
      q_en: "Who was the Chairman of the Drafting Committee of the Indian Constitution?",
      options_hi: ["डॉ. राजेंद्र प्रसाद", "डॉ. बी. आर. आंबेडकर", "पं. जवाहरलाल नेहरू", "सरदार पटेल"],
      options_en: ["Dr. Rajendra Prasad", "Dr. B. R. Ambedkar", "Pt. Jawaharlal Nehru", "Sardar Patel"],
      answer: 1,
      exp_hi: "डॉ. भीमराव आंबेडकर संविधान प्रारूप समिति के अध्यक्ष थे।",
      exp_en: "Dr. B. R. Ambedkar chaired the Drafting Committee."
    },
    {
      id: "M_SST_12", section: "sst",
      q_hi: "मौर्य साम्राज्य के संस्थापक कौन थे?",
      q_en: "Who founded the Maurya Empire?",
      options_hi: ["अशोक", "चंद्रगुप्त मौर्य", "बिंदुसार", "हर्षवर्धन"],
      options_en: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Harshavardhana"],
      answer: 1,
      exp_hi: "कौटिल्य (चाणक्य) की सहायता से चंद्रगुप्त मौर्य ने मौर्य साम्राज्य की स्थापना की।",
      exp_en: "Chandragupta Maurya founded the Maurya Empire."
    },
    {
      id: "M_SST_13", section: "sst",
      q_hi: "कलिंग युद्ध के बाद किस महान शासक ने बौद्ध धर्म अपनाया था?",
      q_en: "Which ruler embraced Buddhism after the Kalinga War?",
      options_hi: ["समुद्रगुप्त", "सम्राट अशोक", "अकबर", "कनिष्क"],
      options_en: ["Samudragupta", "Emperor Ashoka", "Akbar", "Kanishka"],
      answer: 1,
      exp_hi: "261 ईसा पूर्व कलिंग युद्ध के भीषण रक्तपात के बाद अशोक ने अहिंसा और धम्म अपना लिया।",
      exp_en: "Emperor Ashoka adopted Buddhism after witnessing the Kalinga War."
    },
    {
      id: "M_SST_14", section: "sst",
      q_hi: "प्लासी का युद्ध (Battle of Plassey) किस वर्ष लड़ा गया था?",
      q_en: "In which year was the Battle of Plassey fought?",
      options_hi: ["1757", "1764", "1857", "1905"],
      options_en: ["1757", "1764", "1857", "1905"],
      answer: 0,
      exp_hi: "23 जून 1757 को रॉबर्ट क्लाइव और सिराजुद्दौला के बीच प्लासी का युद्ध हुआ।",
      exp_en: "The Battle of Plassey was fought in 1757."
    },
    {
      id: "M_SST_15", section: "sst",
      q_hi: "'भारत छोड़ो आंदोलन' (Quit India Movement) कब शुरू हुआ था?",
      q_en: "When was the Quit India Movement launched?",
      options_hi: ["1920", "1930", "1942", "1945"],
      options_en: ["1920", "1930", "1942", "1945"],
      answer: 2,
      exp_hi: "8 अगस्त 1942 को महात्मा गाँधी ने 'करो या मरो' के नारे के साथ यह आंदोलन शुरू किया।",
      exp_en: "The Quit India Movement began in August 1942."
    },
    {
      id: "M_SST_16", section: "sst",
      q_hi: "लोकसभा के सदस्य बनने के लिए न्यूनतम आयु क्या है?",
      q_en: "What is the minimum age to become a member of the Lok Sabha?",
      options_hi: ["18 वर्ष", "21 वर्ष", "25 वर्ष", "30 वर्ष"],
      options_en: ["18 years", "21 years", "25 years", "30 years"],
      answer: 2,
      exp_hi: "लोकसभा सदस्य हेतु न्यूनतम आयु 25 वर्ष और राज्यसभा हेतु 30 वर्ष है।",
      exp_en: "Minimum age for Lok Sabha is 25 years (30 for Rajya Sabha)."
    },
    {
      id: "M_SST_17", section: "sst",
      q_hi: "भारत का सर्वोच्च न्यायालय (Supreme Court) कहाँ स्थित है?",
      q_en: "Where is the Supreme Court of India located?",
      options_hi: ["मुंबई", "कोलकाता", "नई दिल्ली", "चेन्नई"],
      options_en: ["Mumbai", "Kolkata", "New Delhi", "Chennai"],
      answer: 2,
      exp_hi: "भारत का सर्वोच्च न्यायालय नई दिल्ली में स्थित है।",
      exp_en: "The Supreme Court of India is situated in New Delhi."
    },
    {
      id: "M_SST_18", section: "sst",
      q_hi: "भारतीय संविधान में 'राज्य के नीति निर्देशक तत्व' (DPSP) किस देश से लिए गए हैं?",
      q_en: "From which country's constitution were the Directive Principles (DPSP) borrowed?",
      options_hi: ["अमेरिका", "आयरलैंड", "ब्रिटेन", "रूस"],
      options_en: ["USA", "Ireland", "UK", "Russia"],
      answer: 1,
      exp_hi: "राज्य के नीति निर्देशक तत्व आयरलैंड के संविधान से लिए गए हैं।",
      exp_en: "DPSP were inspired by the Irish Constitution."
    },
    {
      id: "M_SST_19", section: "sst",
      q_hi: "भारत में सबसे लंबी नदी (भारत में बहने वाली) कौन सी है?",
      q_en: "Which is the longest river flowing primarily within India?",
      options_hi: ["यमुना", "गंगा", "नर्मदा", "कृष्णा"],
      options_en: ["Yamuna", "Ganga", "Narmada", "Krishna"],
      answer: 1,
      exp_hi: "गंगा भारत की सबसे लंबी नदी (लगभग 2,525 किमी) है।",
      exp_en: "The Ganga is the longest river in India (~2,525 km)."
    },
    {
      id: "M_SST_20", section: "sst",
      q_hi: "विश्व का सबसे ऊँचा पर्वत शिखर 'माउंट एवरेस्ट' किस पर्वत श्रृंखला में है?",
      q_en: "Mount Everest belongs to which mountain range?",
      options_hi: ["एंडीज़", "आल्प्स", "हिमालय", "रॉकीज़"],
      options_en: ["Andes", "Alps", "Himalayas", "Rockies"],
      answer: 2,
      exp_hi: "माउंट एवरेस्ट (8,848.86 मी) हिमालय पर्वत श्रृंखला (नेपाल) में स्थित है।",
      exp_en: "Mount Everest is in the Himalayan range."
    },
    {
      id: "M_SST_21", section: "sst",
      q_hi: "पृथ्वी के सबसे बड़े महाद्वीप का नाम क्या है?",
      q_en: "Which is the largest continent on Earth?",
      options_hi: ["अफ्रीका", "एशिया", "यूरोप", "उत्तरी अमेरिका"],
      options_en: ["Africa", "Asia", "Europe", "North America"],
      answer: 1,
      exp_hi: "एशिया क्षेत्रफल और जनसंख्या दोनों में विश्व का सबसे बड़ा महाद्वीप है।",
      exp_en: "Asia is the largest continent in both area and population."
    },
    {
      id: "M_SST_22", section: "sst",
      q_hi: "विश्व का सबसे बड़ा महासागर कौन सा है?",
      q_en: "Which is the largest ocean in the world?",
      options_hi: ["हिंद महासागर", "अटलांटिक महासागर", "प्रशांत महासागर (Pacific)", "आर्कटिक महासागर"],
      options_en: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
      answer: 2,
      exp_hi: "प्रशांत महासागर (Pacific Ocean) क्षेत्रफल और गहराई में सबसे बड़ा है।",
      exp_en: "The Pacific Ocean is the largest and deepest ocean."
    },
    {
      id: "M_SST_23", section: "sst",
      q_hi: "भारत का क्षेत्रफल की दृष्टि से सबसे बड़ा राज्य कौन सा है?",
      q_en: "Which is the largest Indian state by area?",
      options_hi: ["मध्य प्रदेश", "राजस्थान", "महाराष्ट्र", "उत्तर प्रदेश"],
      options_en: ["Madhya Pradesh", "Rajasthan", "Maharashtra", "Uttar Pradesh"],
      answer: 1,
      exp_hi: "राजस्थान भारत का सबसे बड़ा राज्य (क्षेत्रफल के अनुसार) है।",
      exp_en: "Rajasthan is the largest state in India by area."
    },
    {
      id: "M_SST_24", section: "sst",
      q_hi: "भारत का मानक समय (IST) किस देशांतर रेखा से निर्धारित होता है?",
      q_en: "Indian Standard Time (IST) is based on which longitude?",
      options_hi: ["68°7' पूर्व", "82°30' पूर्व", "97°25' पूर्व", "0° देशांतर"],
      options_en: ["68°7' E", "82°30' E", "97°25' E", "0° Prime Meridian"],
      answer: 1,
      exp_hi: "IST 82°30' पूर्वी देशांतर (प्रयागराज के निकट मिर्ज़ापुर) से लिया गया है।",
      exp_en: "IST follows the 82°30' E meridian."
    },
    {
      id: "M_SST_25", section: "sst",
      q_hi: "संविधान में 'शिक्षा का अधिकार' (अनुच्छेद 21A) किस संशोधन द्वारा जोड़ा गया?",
      q_en: "Which Constitutional Amendment inserted Article 21A (Right to Education)?",
      options_hi: ["42वाँ संशोधन", "73वाँ संशोधन", "86वाँ संशोधन (2002)", "91वाँ संशोधन"],
      options_en: ["42nd Amendment", "73rd Amendment", "86th Amendment (2002)", "91st Amendment"],
      answer: 2,
      exp_hi: "86वें संविधान संशोधन अधिनियम, 2002 ने शिक्षा को मौलिक अधिकार (अनुच्छेद 21A) बनाया।",
      exp_en: "The 86th Amendment Act (2002) added Article 21A."
    },
    {
      id: "M_SST_26", section: "sst",
      q_hi: "गौतम बुद्ध ने अपना प्रथम उपदेश कहाँ दिया था?",
      q_en: "Where did Gautama Buddha deliver his first sermon?",
      options_hi: ["बोधगया", "सारनाथ", "लुंबिनी", "कुशीनगर"],
      options_en: ["Bodh Gaya", "Sarnath", "Lumbini", "Kushinagar"],
      answer: 1,
      exp_hi: "गौतम बुद्ध ने पहला उपदेश सारनाथ में दिया था (धर्मचक्र प्रवर्तन)।",
      exp_en: "Buddha gave his first sermon at Sarnath."
    },
    {
      id: "M_SST_27", section: "sst",
      q_hi: "अजंता और एलोरा की प्रसिद्ध गुफाएँ किस राज्य में स्थित हैं?",
      q_en: "In which Indian state are the Ajanta and Ellora caves located?",
      options_hi: ["गुजरात", "मध्य प्रदेश", "महाराष्ट्र", "कर्नाटक"],
      options_en: ["Gujarat", "Madhya Pradesh", "Maharashtra", "Karnataka"],
      answer: 2,
      exp_hi: "अजंता और एलोरा की गुफाएँ महाराष्ट्र (छत्रपति संभाजीनगर/औरंगाबाद) में स्थित हैं।",
      exp_en: "Ajanta and Ellora caves are in Maharashtra."
    },
    {
      id: "M_SST_28", section: "sst",
      q_hi: "भारत में 'हरित क्रांति' का मुख्य संबंध किससे था?",
      q_en: "The Green Revolution in India was mainly associated with:",
      options_hi: ["दूध उत्पादन", "खाद्यान्न (गेहूँ व धान) उत्पादन", "मछली पालन", "कपास उद्योग"],
      options_en: ["Milk production", "Food grain (wheat & rice) production", "Fisheries", "Cotton textiles"],
      answer: 1,
      exp_hi: "एम. एस. स्वामीनाथन के योगदान से हरित क्रांति ने खाद्यान्न उत्पादन में भारी वृद्धि की।",
      exp_en: "Green Revolution dramatically boosted food grain production."
    },
    {
      id: "M_SST_29", section: "sst",
      q_hi: "भूमध्य रेखा (Equator) कितने डिग्री अक्षांश पर स्थित है?",
      q_en: "At what latitude is the Equator located?",
      options_hi: ["0°", "23.5° N", "23.5° S", "66.5° N"],
      options_en: ["0°", "23.5° N", "23.5° S", "66.5° N"],
      answer: 0,
      exp_hi: "भूमध्य रेखा 0° अक्षांश पर पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है।",
      exp_en: "The Equator lies at 0° latitude."
    },
    {
      id: "M_SST_30", section: "sst",
      q_hi: "रिज़र्व बैंक ऑफ इंडिया (RBI) की स्थापना किस वर्ष हुई थी?",
      q_en: "In which year was the Reserve Bank of India (RBI) established?",
      options_hi: ["1935", "1947", "1950", "1969"],
      options_en: ["1935", "1947", "1950", "1969"],
      answer: 0,
      exp_hi: "RBI अधिनियम 1934 के अंतर्गत 1 अप्रैल 1935 को RBI की स्थापना हुई।",
      exp_en: "RBI was established on 1 April 1935."
    },
    {
      id: "M_SST_31", section: "sst",
      q_hi: "भारत में 'सती प्रथा' का अंत 1829 में किसके प्रयासों से हुआ?",
      q_en: "Who led the social reform campaign leading to the abolition of Sati in 1829?",
      options_hi: ["राजा राममोहन राय", "दयानंद सरस्वती", "स्वामी विवेकानंद", "महात्मा फुले"],
      options_en: ["Raja Ram Mohan Roy", "Dayananda Saraswati", "Swami Vivekananda", "Mahatma Phule"],
      answer: 0,
      exp_hi: "राजा राममोहन राय के प्रयासों से लॉर्ड विलियम बेंटिंक ने 1829 में सती प्रथा पर रोक लगाई।",
      exp_en: "Raja Ram Mohan Roy spearheaded the abolition of Sati."
    },
    {
      id: "M_SST_32", section: "sst",
      q_hi: "'मौलिक कर्तव्य' (Fundamental Duties) संविधान के किस भाग में शामिल हैं?",
      q_en: "In which part of the Indian Constitution are Fundamental Duties placed?",
      options_hi: ["भाग III", "भाग IV", "भाग IV-A (अनुच्छेद 51A)", "भाग V"],
      options_en: ["Part III", "Part IV", "Part IV-A (Article 51A)", "Part V"],
      answer: 2,
      exp_hi: "42वें संविधान संशोधन (1976) द्वारा भाग IV-A में मौलिक कर्तव्य जोड़े गए।",
      exp_en: "Fundamental Duties are contained in Part IV-A (Article 51A)."
    },
    {
      id: "M_SST_33", section: "sst",
      q_hi: "वायुमंडल की सबसे निचली परत जिसमें मौसम संबंधी सभी घटनाएँ होती हैं:",
      q_en: "Which is the lowest layer of the atmosphere where weather occurs?",
      options_hi: ["क्षोभमंडल (Troposphere)", "समतापमंडल", "मध्यमंडल", "बहिर्मंडल"],
      options_en: ["Troposphere", "Stratosphere", "Mesosphere", "Exosphere"],
      answer: 0,
      exp_hi: "बारिश, बादल, आँधी और मौसम की सभी घटनाएँ क्षोभमंडल में होती हैं।",
      exp_en: "All weather phenomena take place in the troposphere."
    },
    {
      id: "M_SST_34", section: "sst",
      q_hi: "मुगल साम्राज्य के संस्थापक कौन थे?",
      q_en: "Who founded the Mughal Empire in India?",
      options_hi: ["बाबर", "अकबर", "हुमायूँ", "शाहजहाँ"],
      options_en: ["Babur", "Akbar", "Humayun", "Shah Jahan"],
      answer: 0,
      exp_hi: "1526 में पानीपत के प्रथम युद्ध के बाद बाबर ने मुगल साम्राज्य की स्थापना की।",
      exp_en: "Babur founded the Mughal Empire after the First Battle of Panipat (1526)."
    },
    {
      id: "M_SST_35", section: "sst",
      q_hi: "काली मिट्टी (Black Soil) मुख्यतः किस फसल की खेती के लिए सर्वाधिक उपयुक्त है?",
      q_en: "Black soil (Regur) is most suitable for growing which crop?",
      options_hi: ["चाय", "कपास (Cotton)", "सेब", "जूट"],
      options_en: ["Tea", "Cotton", "Apple", "Jute"],
      answer: 1,
      exp_hi: "काली मिट्टी को 'कपास की मिट्टी' (Black Cotton Soil) भी कहा जाता है।",
      exp_en: "Black soil retains moisture well and is ideal for cotton."
    },
    {
      id: "M_SST_36", section: "sst",
      q_hi: "संयुक्त राष्ट्र संघ (UNO) की स्थापना किस वर्ष हुई थी?",
      q_en: "In which year was the United Nations (UN) established?",
      options_hi: ["1919", "1945", "1950", "1962"],
      options_en: ["1919", "1945", "1950", "1962"],
      answer: 1,
      exp_hi: "24 अक्टूबर 1945 को संयुक्त राष्ट्र संघ की स्थापना हुई थी।",
      exp_en: "The United Nations was founded on 24 October 1945."
    },
    {
      id: "M_SST_37", section: "sst",
      q_hi: "रबी की फसल (Rabi Crop) का उदाहरण कौन सा है?",
      q_en: "Which of the following is a Rabi crop?",
      options_hi: ["धान", "मक्का", "गेहूँ", "कपास"],
      options_en: ["Rice (Paddy)", "Maize", "Wheat", "Cotton"],
      answer: 2,
      exp_hi: "गेहूँ, चना और सरसों सर्दियों में बोई जाने वाली रबी की फसलें हैं।",
      exp_en: "Wheat is a major winter (Rabi) crop."
    },
    {
      id: "M_SST_38", section: "sst",
      q_hi: "भारतीय राष्ट्रपति का कार्यकाल कितने वर्षों का होता है?",
      q_en: "What is the term of office of the President of India?",
      options_hi: ["4 वर्ष", "5 वर्ष", "6 वर्ष", "जीवनभर"],
      options_en: ["4 years", "5 years", "6 years", "Lifetime"],
      answer: 1,
      exp_hi: "भारत के राष्ट्रपति का कार्यकाल पद ग्रहण करने से 5 वर्ष का होता है।",
      exp_en: "The President of India serves a 5-year term."
    },
    {
      id: "M_SST_39", section: "sst",
      q_hi: "भूकंप की तीव्रता किस यंत्र से मापी जाती है?",
      q_en: "Which instrument is used to record earthquake waves?",
      options_hi: ["बैरोमीटर", "सिस्मोग्राफ (Seismograph)", "थर्मामीटर", "एनीमोमीटर"],
      options_en: ["Barometer", "Seismograph", "Thermometer", "Anemometer"],
      answer: 1,
      exp_hi: "भूकंप तरंगों को सिस्मोग्राफ से रिकॉर्ड किया जाता है।",
      exp_en: "Earthquake vibrations are recorded using a seismograph."
    },
    {
      id: "M_SST_40", section: "sst",
      q_hi: "भारत के प्रथम राष्ट्रपति कौन थे?",
      q_en: "Who was the first President of India?",
      options_hi: ["डॉ. एस. राधाकृष्णन", "डॉ. राजेंद्र प्रसाद", "पं. जवाहरलाल नेहरू", "डॉ. ज़ाकिर हुसैन"],
      options_en: ["Dr. S. Radhakrishnan", "Dr. Rajendra Prasad", "Pt. Jawaharlal Nehru", "Dr. Zakir Husain"],
      answer: 1,
      exp_hi: "डॉ. राजेंद्र प्रसाद स्वतंत्र भारत के प्रथम राष्ट्रपति थे।",
      exp_en: "Dr. Rajendra Prasad served as the first President of India."
    }
  ];

  if (window.MIDDLE_PAPER && Array.isArray(window.MIDDLE_PAPER.questions)) {
    window.MIDDLE_PAPER.questions.push(...extra);
  }
})();
