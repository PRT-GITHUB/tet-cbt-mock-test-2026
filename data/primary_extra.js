// प्राथमिक शाला (Primary Level: Class 1–5) अतिरिक्त 150 प्रश्न
// 30 CDP + 30 Hindi + 30 English + 30 Maths + 30 EVS = 150
// Combined with data/primary.js (50) => Total 200 unique questions!

(function () {
  const extra = [
    // ==================== CDP EXTRA (30: 11–40) ====================
    {
      id: "P_CDP_11", section: "cdp",
      q_hi: "पियाजे की 'संवेदी-गामक अवस्था' (Sensorimotor Stage) की आयु सीमा क्या है?",
      q_en: "What is the age range of Piaget's Sensorimotor Stage?",
      options_hi: ["जन्म से 2 वर्ष", "2 से 7 वर्ष", "7 से 11 वर्ष", "11 से 15 वर्ष"],
      options_en: ["Birth to 2 years", "2 to 7 years", "7 to 11 years", "11 to 15 years"],
      answer: 0,
      exp_hi: "संवेदी-गामक अवस्था जन्म से 2 वर्ष तक होती है, जिसमें बच्चा इंद्रियों और क्रियाओं से सीखता है।",
      exp_en: "The sensorimotor stage lasts from birth to 2 years, when infants learn through senses and actions."
    },
    {
      id: "P_CDP_12", section: "cdp",
      q_hi: "वस्तु स्थायित्व (Object Permanence) की समझ पियाजे की किस अवस्था में आती है?",
      q_en: "In which stage of Piaget's theory does 'Object Permanence' develop?",
      options_hi: ["संवेदी-गामक अवस्था", "पूर्व-संक्रियात्मक अवस्था", "मूर्त संक्रियात्मक अवस्था", "औपचारिक संक्रियात्मक अवस्था"],
      options_en: ["Sensorimotor stage", "Pre-operational stage", "Concrete operational stage", "Formal operational stage"],
      answer: 0,
      exp_hi: "संवेदी-गामक अवस्था के अंत में बच्चा समझने लगता है कि वस्तु न दिखने पर भी मौजूद रहती है।",
      exp_en: "Object permanence develops during the sensorimotor stage."
    },
    {
      id: "P_CDP_13", section: "cdp",
      q_hi: "अहंकेंद्रवाद (Egocentrism) पियाजे की किस अवस्था की मुख्य विशेषता है?",
      q_en: "Egocentrism is a key feature of which Piagetian stage?",
      options_hi: ["संवेदी-गामक", "पूर्व-संक्रियात्मक", "मूर्त संक्रियात्मक", "औपचारिक संक्रियात्मक"],
      options_en: ["Sensorimotor", "Pre-operational", "Concrete operational", "Formal operational"],
      answer: 1,
      exp_hi: "2 से 7 वर्ष की पूर्व-संक्रियात्मक अवस्था में बच्चे केवल अपने दृष्टिकोण से संसार को देखते हैं।",
      exp_en: "In the pre-operational stage (2–7 years), children struggle to see perspectives other than their own."
    },
    {
      id: "P_CDP_14", section: "cdp",
      q_hi: "वायगोत्स्की के सिद्धांत में 'पाड़' या 'ढाँचा' (Scaffolding) का अर्थ क्या है?",
      q_en: "In Vygotsky's theory, what does 'Scaffolding' mean?",
      options_hi: ["स्थायी दंड देना", "आवश्यकता पड़ने पर अस्थायी सहायता देना", "बच्चे को अकेले छोड़ देना", "रटने का निर्देश देना"],
      options_en: ["Permanent punishment", "Temporary support as needed", "Leaving the child alone", "Instruction to memorize"],
      answer: 1,
      exp_hi: "Scaffolding वह अस्थायी सहायता है जो शिक्षक या साथी बच्चे को स्वतंत्र रूप से सीखने के दौरान देते हैं।",
      exp_en: "Scaffolding refers to temporary support provided until the learner can perform independently."
    },
    {
      id: "P_CDP_15", section: "cdp",
      q_hi: "संरक्षण (Conservation) का गुण पियाजे के अनुसार किस अवस्था में विकसित होता है?",
      q_en: "According to Piaget, conservation develops during which stage?",
      options_hi: ["संवेदी-गामक", "पूर्व-संक्रियात्मक", "मूर्त संक्रियात्मक", "शैशवावस्था"],
      options_en: ["Sensorimotor", "Pre-operational", "Concrete operational", "Infancy"],
      answer: 2,
      exp_hi: "मूर्त संक्रियात्मक अवस्था (7–11 वर्ष) में बच्चा समझने लगता है कि आकार बदलने पर मात्रा नहीं बदलती।",
      exp_en: "Children in the concrete operational stage understand that quantity stays the same despite shape changes."
    },
    {
      id: "P_CDP_16", section: "cdp",
      q_hi: "'प्रयत्न एवं त्रुटि' (Trial and Error) अधिगम सिद्धांत किसने दिया?",
      q_en: "Who proposed the 'Trial and Error' theory of learning?",
      options_hi: ["थॉर्नडाइक", "पावलव", "स्किनर", "पियाजे"],
      options_en: ["Thorndike", "Pavlov", "Skinner", "Piaget"],
      answer: 0,
      exp_hi: "ई. एल. थॉर्नडाइक ने बिल्ली पर प्रयोग करके प्रयत्न एवं त्रुटि का सिद्धांत दिया।",
      exp_en: "E. L. Thorndike proposed the Trial and Error theory based on his puzzle-box experiments."
    },
    {
      id: "P_CDP_17", section: "cdp",
      q_hi: "'शास्त्रीय अनुबंधन' (Classical Conditioning) के जनक कौन हैं?",
      q_en: "Who is the father of Classical Conditioning?",
      options_hi: ["बी. एफ. स्किनर", "इवान पावलव", "अल्बर्ट बांडुरा", "जे. बी. वॉटसन"],
      options_en: ["B. F. Skinner", "Ivan Pavlov", "Albert Bandura", "J. B. Watson"],
      answer: 1,
      exp_hi: "रूसी मनोवैज्ञानिक इवान पावलव ने कुत्ते पर प्रयोग करके शास्त्रीय अनुबंधन सिद्धांत दिया।",
      exp_en: "Russian physiologist Ivan Pavlov discovered classical conditioning."
    },
    {
      id: "P_CDP_18", section: "cdp",
      q_hi: "'क्रियाप्रसूत अनुबंधन' (Operant Conditioning) सिद्धांत किसने प्रतिपादित किया?",
      q_en: "Who formulated the theory of Operant Conditioning?",
      options_hi: ["स्किनर", "कोहलर", "फ्रायड", "ब्रूनर"],
      options_en: ["Skinner", "Kohler", "Freud", "Bruner"],
      answer: 0,
      exp_hi: "बी. एफ. स्किनर ने पुनर्बलन (Reinforcement) और दंड पर आधारित क्रियाप्रसूत अनुबंधन सिद्धांत दिया।",
      exp_en: "B. F. Skinner developed operant conditioning focusing on reinforcement and punishment."
    },
    {
      id: "P_CDP_19", section: "cdp",
      q_hi: "सामाजिक अधिगम सिद्धांत (Social Learning Theory) किसके द्वारा दिया गया?",
      q_en: "Who proposed the Social Learning Theory?",
      options_hi: ["अल्बर्ट बांडुरा", "स्पीयरमैन", "गिलफोर्ड", "थर्स्टन"],
      options_en: ["Albert Bandura", "Spearman", "Guilford", "Thurstone"],
      answer: 0,
      exp_hi: "अल्बर्ट बांडुरा ने बताया कि बच्चे दूसरों का अवलोकन और अनुकरण (Observation & Imitation) करके सीखते हैं।",
      exp_en: "Albert Bandura showed that children learn through observation and modeling."
    },
    {
      id: "P_CDP_20", section: "cdp",
      q_hi: "सीखने का 'अंतर्दृष्टि सिद्धांत' (Insight Theory) किसने दिया?",
      q_en: "Who proposed the Insight Theory of learning?",
      options_hi: ["वोल्फगैंग कोहलर", "थॉर्नडाइक", "स्किनर", "पावलव"],
      options_en: ["Wolfgang Kohler", "Thorndike", "Skinner", "Pavlov"],
      answer: 0,
      exp_hi: "कोहलर ने सुल्तान नामक चिंपैंजी पर प्रयोग करके सूझ/अंतर्दृष्टि का सिद्धांत प्रतिपादित किया।",
      exp_en: "Kohler proposed the Insight Learning theory through his experiments on chimpanzees."
    },
    {
      id: "P_CDP_21", section: "cdp",
      q_hi: "थॉर्नडाइक के मुख्य सीखने के नियम कौन से हैं?",
      q_en: "Which are Thorndike's three primary laws of learning?",
      options_hi: [
        "तत्परता, अभ्यास एवं प्रभाव का नियम",
        "दंड, पुरस्कार एवं निंदा का नियम",
        "अनुकरण, रटन एवं स्मृति का नियम",
        "इनमें से कोई नहीं"
      ],
      options_en: [
        "Law of Readiness, Exercise, and Effect",
        "Law of Punishment, Reward, and Blame",
        "Law of Imitation, Rote, and Memory",
        "None of these"
      ],
      answer: 0,
      exp_hi: "थॉर्नडाइक के 3 मुख्य नियम हैं: तत्परता का नियम, अभ्यास का नियम और प्रभाव का नियम।",
      exp_en: "Thorndike's primary laws are Readiness, Exercise, and Effect."
    },
    {
      id: "P_CDP_22", section: "cdp",
      q_hi: "डिसग्राफिया (Dysgraphia) किस प्रकार की अधिगम अक्षमता है?",
      q_en: "Dysgraphia is a learning disability related to:",
      options_hi: ["पढ़ना", "लिखना", "गणना करना", "बोलना"],
      options_en: ["Reading", "Writing", "Calculation", "Speaking"],
      answer: 1,
      exp_hi: "डिसग्राफिया लेखन संबंधी कठिनाई (खराब लिखावट, वर्तनी त्रुटि, लिखने में असुविधा) है।",
      exp_en: "Dysgraphia affects writing ability, handwriting, and spelling."
    },
    {
      id: "P_CDP_23", section: "cdp",
      q_hi: "बुद्धि का 'द्वि-कारक सिद्धांत' (Two-Factor Theory) किसने दिया?",
      q_en: "Who gave the Two-Factor Theory of intelligence?",
      options_hi: ["चार्ल्स स्पीयरमैन", "हावर्ड गार्डनर", "बिने", "टर्मन"],
      options_en: ["Charles Spearman", "Howard Gardner", "Binet", "Terman"],
      answer: 0,
      exp_hi: "स्पीयरमैन ने 'g' (सामान्य) और 's' (विशिष्ट) कारक बताए थे।",
      exp_en: "Spearman proposed general ('g') and specific ('s') intelligence factors."
    },
    {
      id: "P_CDP_24", section: "cdp",
      q_hi: "प्रथम बुद्धि परीक्षण किसने तैयार किया?",
      q_en: "Who developed the first intelligence test?",
      options_hi: ["बिने और साइमन", "थॉर्नडाइक", "वाटसन", "कोहलबर्ग"],
      options_en: ["Binet and Simon", "Thorndike", "Watson", "Kohlberg"],
      answer: 0,
      exp_hi: "1905 में अल्फ्रेड बिने और थियोडोर साइमन ने पहला बुद्धि परीक्षण बनाया।",
      exp_en: "Alfred Binet and Theodore Simon developed the first intelligence test in 1905."
    },
    {
      id: "P_CDP_25", section: "cdp",
      q_hi: "विकास के 'शीर्षगामी सिद्धांत' (Cephalocaudal Principle) का अर्थ क्या है?",
      q_en: "What does the Cephalocaudal principle of development mean?",
      options_hi: ["पैर से सिर की ओर", "सिर से पैर की ओर", "केंद्र से बाहर की ओर", "बाहर से केंद्र की ओर"],
      options_en: ["Foot to head", "Head to toe", "Center to outward", "Outward to center"],
      answer: 1,
      exp_hi: "शीर्षगामी (Cephalocaudal) दिशा में विकास सिर से पैर की ओर बढ़ता है।",
      exp_en: "Cephalocaudal development progresses from the head downward to the toes."
    },
    {
      id: "P_CDP_26", section: "cdp",
      q_hi: "विकास के 'अधोगामी सिद्धांत' (Proximodistal) का अर्थ है:",
      q_en: "What does the Proximodistal principle of development mean?",
      options_hi: ["सिर से पैर की ओर", "केंद्र से बाहर (परिधि) की ओर", "दाएँ से बाएँ", "नीचे से ऊपर"],
      options_en: ["Head to toe", "Center of the body outward", "Right to left", "Bottom to top"],
      answer: 1,
      exp_hi: "अधोगामी विकास शरीर के केंद्र (रीढ़/धड़) से बाहर के अंगों (हाथ-उंगलियाँ) की ओर होता है।",
      exp_en: "Proximodistal development moves from the center of the body toward the extremities."
    },
    {
      id: "P_CDP_27", section: "cdp",
      q_hi: "बाल-केंद्रित शिक्षा (Child-Centered Education) के प्रमुख समर्थक कौन हैं?",
      q_en: "Who is a major proponent of Child-Centered Education?",
      options_hi: ["जॉन डीवी", "स्किनर", "पावलव", "वाटसन"],
      options_en: ["John Dewey", "Skinner", "Pavlov", "Watson"],
      answer: 0,
      exp_hi: "जॉन डीवी ने 'करके सीखने' और बाल-केंद्रित प्रगतिशील शिक्षा पर जोर दिया।",
      exp_en: "John Dewey championed progressive, child-centered education and learning by doing."
    },
    {
      id: "P_CDP_28", section: "cdp",
      q_hi: "प्राथमिक विद्यालय में बच्चों के लिए सबसे महत्वपूर्ण समाजीकरण एजेंसी कौन सी है?",
      q_en: "Which is the primary agency of socialization for a young child?",
      options_hi: ["परिवार", "सिनेमा", "पुस्तकालय", "समाचार-पत्र"],
      options_en: ["Family", "Cinema", "Library", "Newspaper"],
      answer: 0,
      exp_hi: "परिवार बच्चे की प्रथम पाठशाला और प्राथमिक समाजीकरण एजेंसी है।",
      exp_en: "The family is the child's first and primary agency of socialization."
    },
    {
      id: "P_CDP_29", section: "cdp",
      q_hi: "मास्लो के आवश्यकताओं के पदानुक्रम में सबसे निचले स्तर पर क्या है?",
      q_en: "What is at the base of Maslow's Hierarchy of Needs?",
      options_hi: ["आत्म-सिद्धि", "सम्मान", "शारीरिक आवश्यकताएँ (भोजन, जल)", "प्रेम एवं अपनत्व"],
      options_en: ["Self-actualization", "Esteem", "Physiological needs (food, water)", "Love and belonging"],
      answer: 2,
      exp_hi: "सबसे पहले आधारभूत शारीरिक आवश्यकताएँ (भोजन, पानी, नींद) आती हैं।",
      exp_en: "Physiological needs form the foundation of Maslow's pyramid."
    },
    {
      id: "P_CDP_30", section: "cdp",
      q_hi: "खेल विधि (Play-Way Method) के जनक कौन माने जाते हैं?",
      q_en: "Who is associated with the Play-Way Method of teaching?",
      options_hi: ["फ्रोबेल", "थॉर्नडाइक", "पावलव", "स्पीयरमैन"],
      options_en: ["Froebel", "Thorndike", "Pavlov", "Spearman"],
      answer: 0,
      exp_hi: "फ्रेडरिक फ्रोबेल ने किंडरगार्टन प्रणाली और खेल-आधारित शिक्षा को बढ़ावा दिया।",
      exp_en: "Friedrich Froebel founded Kindergarten and promoted learning through play."
    },
    {
      id: "P_CDP_31", section: "cdp",
      q_hi: "आंतरिक अभिप्रेरणा (Intrinsic Motivation) का उदाहरण कौन सा है?",
      q_en: "Which is an example of Intrinsic Motivation?",
      options_hi: ["ट्रॉफी जीतने के लिए पढ़ना", "दंड से बचने के लिए गृहकार्य करना", "जानने की जिज्ञासा व आनंद के लिए पढ़ना", "पैसे के लिए प्रश्न हल करना"],
      options_en: ["Studying to win a trophy", "Doing homework to avoid punishment", "Studying out of curiosity and joy", "Solving questions for money"],
      answer: 2,
      exp_hi: "जिज्ञासा और रुचि के कारण बिना बाहरी पुरस्कार के सीखना आंतरिक अभिप्रेरणा है।",
      exp_en: "Learning out of genuine curiosity and enjoyment is intrinsic motivation."
    },
    {
      id: "P_CDP_32", section: "cdp",
      q_hi: "पोर्टफोलियो (Portfolio) आकलन का उपयोग किसलिए किया जाता है?",
      q_en: "What is a student Portfolio used for in assessment?",
      options_hi: ["केवल अंतिम अंक जोड़ने के लिए", "समय के साथ छात्र की प्रगति के नमूने एकत्र करने के लिए", "उपस्थिति दर्ज करने के लिए", "शिकायतें लिखने के लिए"],
      options_en: ["Adding final exam marks only", "Collecting evidence of a student's progress over time", "Recording attendance", "Listing complaints"],
      answer: 1,
      exp_hi: "पोर्टफोलियो छात्र के कार्यों का क्रमिक संग्रह होता है जो समग्र विकास दर्शाता है।",
      exp_en: "A portfolio is a systematic collection of student work showing growth over time."
    },
    {
      id: "P_CDP_33", section: "cdp",
      q_hi: "आनुवंशिकता और वातावरण दोनों का विकास पर क्या प्रभाव पड़ता है?",
      q_en: "How do heredity and environment influence development?",
      options_hi: ["केवल आनुवंशिकता महत्वपूर्ण है", "केवल वातावरण महत्वपूर्ण है", "दोनों की अंतःक्रिया (Interaction) महत्वपूर्ण है", "दोनों का कोई प्रभाव नहीं"],
      options_en: ["Only heredity matters", "Only environment matters", "The interaction of both matters", "Neither has an effect"],
      answer: 2,
      exp_hi: "बाल विकास आनुवंशिकता (Nature) और वातावरण (Nurture) की परस्पर अंतःक्रिया का परिणाम है।",
      exp_en: "Development is the product of continuous interaction between heredity and environment."
    },
    {
      id: "P_CDP_34", section: "cdp",
      q_hi: "RTE 2009 के अनुसार किस आयु वर्ग के बच्चों को निःशुल्क एवं अनिवार्य शिक्षा का अधिकार है?",
      q_en: "Under RTE 2009, which age group is entitled to free and compulsory education?",
      options_hi: ["3 से 10 वर्ष", "6 से 14 वर्ष", "6 से 18 वर्ष", "5 से 12 वर्ष"],
      options_en: ["3 to 10 years", "6 to 14 years", "6 to 18 years", "5 to 12 years"],
      answer: 1,
      exp_hi: "RTE अधिनियम 2009 के तहत 6 से 14 वर्ष के सभी बच्चों को निःशुल्क और अनिवार्य प्रारंभिक शिक्षा का अधिकार है।",
      exp_en: "RTE Act 2009 guarantees free and compulsory education to children aged 6 to 14 years."
    },
    {
      id: "P_CDP_35", section: "cdp",
      q_hi: "संवेगात्मक बुद्धि (Emotional Intelligence) के सिद्धांत को लोकप्रिय किसने बनाया?",
      q_en: "Who popularized the concept of Emotional Intelligence?",
      options_hi: ["डेनियल गोलमैन", "सिगमंड फ्रायड", "बिने", "थॉर्नडाइक"],
      options_en: ["Daniel Goleman", "Sigmund Freud", "Binet", "Thorndike"],
      answer: 0,
      exp_hi: "डेनियल गोलमैन ने अपनी पुस्तक 'Emotional Intelligence' द्वारा इसे लोकप्रिय बनाया।",
      exp_en: "Daniel Goleman popularized Emotional Intelligence."
    },
    {
      id: "P_CDP_36", section: "cdp",
      q_hi: "प्रतिभाशाली (Gifted) बच्चों के शिक्षण के लिए सबसे उपयुक्त तरीका है:",
      q_en: "The most suitable approach for teaching gifted children is:",
      options_hi: ["उन्हें सामान्य कार्य दोहराने देना", "समृद्ध एवं चुनौतीपूर्ण गतिविधियाँ (Enrichment) देना", "उन्हें कक्षा से बाहर बैठाना", "उन्हें दंड देना"],
      options_en: ["Giving repetitive basic drills", "Providing enrichment and challenging activities", "Sending them out of class", "Punishing them"],
      answer: 1,
      exp_hi: "प्रतिभाशाली बच्चों की क्षमता के अनुसार समृद्ध व चुनौतीपूर्ण कार्य देना सर्वोत्तम होता है।",
      exp_en: "Gifted learners benefit most from enrichment activities that challenge their thinking."
    },
    {
      id: "P_CDP_37", section: "cdp",
      q_hi: "प्राथमिक कक्षा में बच्चों की त्रुटियों (Errors) को शिक्षक को कैसे देखना चाहिए?",
      q_en: "How should a teacher view students' errors in a primary classroom?",
      options_hi: ["दंड देने के अवसर के रूप में", "असफलता के प्रमाण के रूप में", "सीखने की प्रक्रिया का स्वाभाविक हिस्सा एवं खिड़की के रूप में", "बच्चे की कम बुद्धि के रूप में"],
      options_en: ["As an opportunity to punish", "As proof of failure", "As a natural part of learning and insight into thinking", "As a sign of low intelligence"],
      answer: 2,
      exp_hi: "त्रुटियाँ यह समझने में मदद करती हैं कि बच्चा किस प्रकार सोच रहा है और उसे कहाँ सहायता चाहिए।",
      exp_en: "Errors provide valuable insight into how children think and where they need support."
    },
    {
      id: "P_CDP_38", section: "cdp",
      q_hi: "शारीरिक दंड (Corporal Punishment) के बारे में RTE 2009 क्या कहता है?",
      q_en: "What does RTE 2009 state about corporal punishment?",
      options_hi: ["कभी-कभी दे सकते हैं", "पूरी तरह प्रतिबंधित है", "प्रधानाध्यापक की अनुमति से दे सकते हैं", "गृहकार्य न करने पर दे सकते हैं"],
      options_en: ["Allowed occasionally", "Strictly prohibited", "Allowed with principal permission", "Allowed for incomplete homework"],
      answer: 1,
      exp_hi: "RTE 2009 की धारा 17 के अनुसार बच्चों को शारीरिक दंड और मानसिक उत्पीड़न देना पूरी तरह प्रतिबंधित है।",
      exp_en: "Section 17 of RTE 2009 strictly prohibits corporal punishment and mental harassment."
    },
    {
      id: "P_CDP_39", section: "cdp",
      q_hi: "मोंटेसरी शिक्षा प्रणाली की संस्थापक कौन हैं?",
      q_en: "Who founded the Montessori method of education?",
      options_hi: ["मारिया मोंटेसरी", "फ्रोबेल", "रूसो", "पेस्टालॉजी"],
      options_en: ["Maria Montessori", "Froebel", "Rousseau", "Pestalozzi"],
      answer: 0,
      exp_hi: "इटली की चिकित्सक व शिक्षाविद डॉ. मारिया मोंटेसरी ने यह प्रणाली विकसित की।",
      exp_en: "Dr. Maria Montessori developed the Montessori method emphasizing self-directed activity."
    },
    {
      id: "P_CDP_40", section: "cdp",
      q_hi: "'सीखने के लिए आकलन' (Assessment FOR Learning) का मुख्य लक्ष्य क्या है?",
      q_en: "What is the main purpose of 'Assessment FOR Learning'?",
      options_hi: ["छात्रों को फेल करना", "रैंक सूची बनाना", "तत्काल प्रतिपुष्टि (Feedback) देकर सीखने में सुधार करना", "केवल प्रमाण-पत्र देना"],
      options_en: ["Failing students", "Creating rank lists", "Providing feedback to improve learning", "Issuing certificates only"],
      answer: 2,
      exp_hi: "Assessment FOR Learning रचनात्मक प्रकृति का होता है और इसका उद्देश्य शिक्षण-अधिगम में सुधार करना है।",
      exp_en: "Assessment FOR learning is formative and aims to guide and improve ongoing learning."
    },

    // ==================== HINDI EXTRA (30: 11–40) ====================
    {
      id: "P_HIN_11", section: "hindi",
      q_hi: "'कमल' शब्द का पर्यायवाची शब्द कौन सा है?",
      q_en: "Which word is a synonym of 'कमल' (Lotus)?",
      options_hi: ["पंकज", "नीरद", "जलधि", "अनल"],
      options_en: ["पंकज", "नीरद", "जलधि", "अनल"],
      answer: 0,
      exp_hi: "'पंकज', 'जलज', 'नीरज' कमल के पर्यायवाची हैं। नीरद = बादल, जलधि = समुद्र।",
      exp_en: "'पंकज' means lotus; 'नीरद' means cloud and 'जलधि' means ocean."
    },
    {
      id: "P_HIN_12", section: "hindi",
      q_hi: "'अंधकार' शब्द का सही विलोम शब्द क्या है?",
      q_en: "What is the antonym of 'अंधकार'?",
      options_hi: ["तम", "प्रकाश", "रात्रि", "अमावस्या"],
      options_en: ["तम", "प्रकाश", "रात्रि", "अमावस्या"],
      answer: 1,
      exp_hi: "'अंधकार' का विलोम शब्द 'प्रकाश' होता है।",
      exp_en: "The opposite of 'अंधकार' (darkness) is 'प्रकाश' (light)."
    },
    {
      id: "P_HIN_13", section: "hindi",
      q_hi: "'हिमालय' में कौन सी संधि है?",
      q_en: "Which sandhi is present in 'हिमालय'?",
      options_hi: ["दीर्घ स्वर संधि", "गुण स्वर संधि", "वृद्धि स्वर संधि", "यण स्वर संधि"],
      options_en: ["दीर्घ स्वर संधि", "गुण स्वर संधि", "वृद्धि स्वर संधि", "यण स्वर संधि"],
      answer: 0,
      exp_hi: "हिम + आलय = हिमालय (अ + आ = आ, दीर्घ स्वर संधि)।",
      exp_en: "हिम + आलय = हिमालय is Dirgha Swar Sandhi."
    },
    {
      id: "P_HIN_14", section: "hindi",
      q_hi: "'घोड़ा' शब्द का पर्यायवाची कौन सा है?",
      q_en: "Which is a synonym of 'घोड़ा'?",
      options_hi: ["अश्व", "गज", "मृग", "सिंह"],
      options_en: ["अश्व", "गज", "मृग", "सिंह"],
      answer: 0,
      exp_hi: "'अश्व', 'तुरंग', 'घोटक' घोड़ा के पर्यायवाची हैं।",
      exp_en: "'अश्व' means horse."
    },
    {
      id: "P_HIN_15", section: "hindi",
      q_hi: "'दूध का दूध, पानी का पानी' लोकोक्ति का सही अर्थ है:",
      q_en: "What does the proverb 'दूध का दूध, पानी का पानी' mean?",
      options_hi: ["दूध मिलाना", "निष्पक्ष एवं सच्चा न्याय करना", "धोखा देना", "काम टालना"],
      options_en: ["Mixing milk", "Doing fair and true justice", "Cheating", "Postponing work"],
      answer: 1,
      exp_hi: "इसका अर्थ सच और झूठ को अलग कर निष्पक्ष न्याय करना होता है।",
      exp_en: "It means delivering impartial justice by separating truth from falsehood."
    },
    {
      id: "P_HIN_16", section: "hindi",
      q_hi: "'नीला आसमान' में 'नीला' शब्द क्या है?",
      q_en: "In 'नीला आसमान', what part of speech is 'नीला'?",
      options_hi: ["संज्ञा", "सर्वनाम", "विशेषण", "क्रिया"],
      options_en: ["Noun", "Pronoun", "Adjective", "Verb"],
      answer: 2,
      exp_hi: "'नीला' आसमान की विशेषता बता रहा है, अतः यह गुणवाचक विशेषण है।",
      exp_en: "'नीला' describes the sky, so it is an adjective (विशेषण)."
    },
    {
      id: "P_HIN_17", section: "hindi",
      q_hi: "'पुस्तक' शब्द का बहुवचन रूप क्या है?",
      q_en: "What is the plural of 'पुस्तक'?",
      options_hi: ["पुस्तकों", "पुस्तकें", "पुस्तकाएँ", "पुस्तकेँ"],
      options_en: ["पुस्तकों", "पुस्तकें", "पुस्तकाएँ", "पुस्तकेँ"],
      answer: 1,
      exp_hi: "'पुस्तक' का सामान्य बहुवचन 'पुस्तकें' होता है।",
      exp_en: "The plural of 'पुस्तक' is 'पुस्तकें'."
    },
    {
      id: "P_HIN_18", section: "hindi",
      q_hi: "'पढ़ाई' शब्द में कौन सा प्रत्यय (Suffix) जुड़ा है?",
      q_en: "Which suffix (प्रत्यय) is attached to 'पढ़ाई'?",
      options_hi: ["पढ़", "आई", "ई", "ढ़ाई"],
      options_en: ["पढ़", "आई", "ई", "ढ़ाई"],
      answer: 1,
      exp_hi: "'पढ़' + 'आई' = पढ़ाई।",
      exp_en: "'पढ़' + 'आई' = पढ़ाई."
    },
    {
      id: "P_HIN_19", section: "hindi",
      q_hi: "'सुख' शब्द का विलोम शब्द क्या है?",
      q_en: "What is the antonym of 'सुख'?",
      options_hi: ["खुशी", "दुःख", "हर्ष", "आनंद"],
      options_en: ["खुशी", "दुःख", "हर्ष", "आनंद"],
      answer: 1,
      exp_hi: "'सुख' का विपरीतार्थक शब्द 'दुःख' होता है।",
      exp_en: "The antonym of 'सुख' (happiness) is 'दुःख' (sorrow)."
    },
    {
      id: "P_HIN_20", section: "hindi",
      q_hi: "निम्न में से कौन सा शब्द 'पानी' का पर्यायवाची नहीं है?",
      q_en: "Which of the following is NOT a synonym of 'पानी' (Water)?",
      options_hi: ["जल", "नीर", "वारि", "वायु"],
      options_en: ["जल", "नीर", "वारि", "वायु"],
      answer: 3,
      exp_hi: "'वायु' हवा का पर्यायवाची है, जल/नीर/वारि पानी के पर्यायवाची हैं।",
      exp_en: "'वायु' means air, whereas जल, नीर, and वारि mean water."
    },
    {
      id: "P_HIN_21", section: "hindi",
      q_hi: "'राजा' शब्द का स्त्रीलिंग रूप क्या है?",
      q_en: "What is the feminine form of 'राजा'?",
      options_hi: ["राजकुमारी", "रानी", "राजमाता", "महारानी"],
      options_en: ["राजकुमारी", "रानी", "राजमाता", "महारानी"],
      answer: 1,
      exp_hi: "'राजा' का सही स्त्रीलिंग 'रानी' होता है।",
      exp_en: "The feminine form of 'राजा' (king) is 'रानी' (queen)."
    },
    {
      id: "P_HIN_22", section: "hindi",
      q_hi: "हिन्दी वर्णमाला में कुल कितने मुख्य स्वर माने जाते हैं?",
      q_en: "How many vowels (स्वर) are traditionally counted in Hindi?",
      options_hi: ["9", "11", "13", "15"],
      options_en: ["9", "11", "13", "15"],
      answer: 1,
      exp_hi: "हिन्दी में 11 मूल स्वर (अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ) माने जाते हैं।",
      exp_en: "Standard Hindi has 11 vowels (plus 2 ayogvah: अं, अः)."
    },
    {
      id: "P_HIN_23", section: "hindi",
      q_hi: "'मुँह में पानी आना' मुहावरे का अर्थ है:",
      q_en: "What does 'मुँह में पानी आना' mean?",
      options_hi: ["प्यास लगना", "लालच आना / जी ललचाना", "तबीयत खराब होना", "गुस्सा आना"],
      options_en: ["Feeling thirsty", "Being tempted / mouth watering", "Feeling sick", "Getting angry"],
      answer: 1,
      exp_hi: "'मुँह में पानी आना' का अर्थ किसी अच्छी चीज़ को देखकर लालच या इच्छा जागना है।",
      exp_en: "It means to be strongly tempted by something."
    },
    {
      id: "P_HIN_24", section: "hindi",
      q_hi: "'जो सब कुछ जानता हो' वाक्यांश के लिए एक शब्द है:",
      q_en: "One word for 'जो सब कुछ जानता हो' (one who knows everything):",
      options_hi: ["अल्पज्ञ", "सर्वज्ञ", "अज्ञ", "विशेषज्ञ"],
      options_en: ["अल्पज्ञ", "सर्वज्ञ", "अज्ञ", "विशेषज्ञ"],
      answer: 1,
      exp_hi: "जो सब कुछ जानता हो उसे 'सर्वज्ञ' कहते हैं।",
      exp_en: "'सर्वज्ञ' means omniscient (all-knowing)."
    },
    {
      id: "P_HIN_25", section: "hindi",
      q_hi: "'सदा सत्य बोलना चाहिए।' — यहाँ 'सत्य' शब्द का विलोम है:",
      q_en: "What is the antonym of 'सत्य'?",
      options_hi: ["सच", "असत्य", "धर्म", "न्याय"],
      options_en: ["सच", "असत्य", "धर्म", "न्याय"],
      answer: 1,
      exp_hi: "'सत्य' का विलोम शब्द 'असत्य' या 'झूठ' होता है।",
      exp_en: "The opposite of 'सत्य' (truth) is 'असत्य' (falsehood)."
    },
    {
      id: "P_HIN_26", section: "hindi",
      q_hi: "'माता-पिता' में कौन सा समास है?",
      q_en: "Which Samas is in 'माता-पिता'?",
      options_hi: ["द्वंद्व समास", "द्विगु समास", "तत्पुरुष समास", "कर्मधारय समास"],
      options_en: ["द्वंद्व समास", "द्विगु समास", "तत्पुरुष समास", "कर्मधारय समास"],
      answer: 0,
      exp_hi: "जहाँ दोनों पद प्रधान हों और 'और/या' का लोप हो, वहाँ द्वंद्व समास होता है।",
      exp_en: "'माता-पिता' means mother and father, making it द्वंद्व समास."
    },
    {
      id: "P_HIN_27", section: "hindi",
      q_hi: "'चतुर' शब्द का समानार्थी (पर्यायवाची) शब्द है:",
      q_en: "Which is a synonym of 'चतुर'?",
      options_hi: ["मूर्ख", "होशियार", "आलसी", "धीमा"],
      options_en: ["मूर्ख", "होशियार", "आलसी", "धीमा"],
      answer: 1,
      exp_hi: "'चतुर' का पर्यायवाची 'होशियार / चालाक / निपुण' है।",
      exp_en: "'होशियार' means clever/smart, same as 'चतुर'."
    },
    {
      id: "P_HIN_28", section: "hindi",
      q_hi: "'भारत हमारा देश है।' में 'हमारा' शब्द क्या है?",
      q_en: "In 'भारत हमारा देश है।', what is 'हमारा'?",
      options_hi: ["संज्ञा", "सर्वनाम", "क्रिया", "अव्यय"],
      options_en: ["Noun", "Pronoun", "Verb", "Indeclinable"],
      answer: 1,
      exp_hi: "'हमारा' संज्ञा के स्थान पर प्रयुक्त होने वाला सर्वनाम शब्द है।",
      exp_en: "'हमारा' (our) is a pronoun."
    },
    {
      id: "P_HIN_29", section: "hindi",
      q_hi: "'पेड़ से पत्ता गिरा।' वाक्य में कौन सा कारक है?",
      q_en: "Which case (कारक) is used in 'पेड़ से पत्ता गिरा।'?",
      options_hi: ["करण कारक", "अपादान कारक", "कर्म कारक", "अधिकरण कारक"],
      options_en: ["करण कारक", "अपादान कारक", "कर्म कारक", "अधिकरण कारक"],
      answer: 1,
      exp_hi: "जहाँ अलग होने (separation) का भाव हो, वहाँ 'अपादान कारक' (से) होता है।",
      exp_en: "Separation ('falling from the tree') uses अपादान कारक."
    },
    {
      id: "P_HIN_30", section: "hindi",
      q_hi: "प्राथमिक स्तर पर कहानी सुनाने का सबसे बड़ा लाभ क्या है?",
      q_en: "What is the biggest benefit of storytelling at the primary level?",
      options_hi: [
        "समय काटना",
        "बच्चों की कल्पनाशक्ति, सुनने की क्षमता और शब्दावली का विकास",
        "केवल कठिन व्याकरण सिखाना",
        "बच्चों को सुलाना"
      ],
      options_en: [
        "Passing time",
        "Developing imagination, listening skills, and vocabulary",
        "Teaching only tough grammar",
        "Putting children to sleep"
      ],
      answer: 1,
      exp_hi: "कहानियाँ रोचक ढंग से बच्चों में कल्पनाशीलता और भाषा की स्वाभाविक समझ विकसित करती हैं।",
      exp_en: "Storytelling naturally builds listening comprehension, vocabulary, and imagination."
    },
    {
      id: "P_HIN_31", section: "hindi",
      q_hi: "'तिरंगा' शब्द में कौन सा समास है?",
      q_en: "Which Samas is present in 'तिरंगा'?",
      options_hi: ["द्विगु समास", "द्वंद्व समास", "अव्ययीभाव समास", "तत्पुरुष समास"],
      options_en: ["द्विगु समास", "द्वंद्व समास", "अव्ययीभाव समास", "तत्पुरुष समास"],
      answer: 0,
      exp_hi: "'तिरंगा' (तीन रंगों का समाहार) का पहला पद संख्यावाचक है, इसलिए यह द्विगु समास है।",
      exp_en: "Because the first word denotes a number ('तीन'), it is द्विगु समास."
    },
    {
      id: "P_HIN_32", section: "hindi",
      q_hi: "शुद्ध वर्तनी वाला शब्द चुनिए:",
      q_en: "Choose the correctly spelled Hindi word:",
      options_hi: ["आशीर्वाद", "आशिर्वाद", "आर्शीवाद", "अशीर्वाद"],
      options_en: ["आशीर्वाद", "आशिर्वाद", "आर्शीवाद", "अशीर्वाद"],
      answer: 0,
      exp_hi: "सही वर्तनी 'आशीर्वाद' है।",
      exp_en: "The correct spelling is 'आशीर्वाद'."
    },
    {
      id: "P_HIN_33", section: "hindi",
      q_hi: "'राम बहुत तेज़ दौड़ता है।' में 'तेज़' क्या है?",
      q_en: "In 'राम बहुत तेज़ दौड़ता है।', what is 'तेज़'?",
      options_hi: ["संज्ञा", "क्रिया-विशेषण", "सर्वनाम", "कारक"],
      options_en: ["Noun", "Adverb", "Pronoun", "Case"],
      answer: 1,
      exp_hi: "'तेज़' दौड़ने की क्रिया की विशेषता बताता है, अतः यह क्रिया-विशेषण है।",
      exp_en: "'तेज़' modifies the verb 'दौड़ता है', so it is an adverb."
    },
    {
      id: "P_HIN_34", section: "hindi",
      q_hi: "'कवि' शब्द का बहुवचन रूप क्या होता है?",
      q_en: "What is the common plural marker form of 'कवि'?",
      options_hi: ["कवियों/कविगण", "कवियें", "कविताएँ", "कवे"],
      options_en: ["कवियों/कविगण", "कवियें", "कविताएँ", "कवे"],
      answer: 0,
      exp_hi: "'कवि' का समूहवाचक बहुवचन 'कविगण' (विभक्ति सहित 'कवियों') होता है।",
      exp_en: "The plural usage is 'कविगण' (or 'कवियों' with postpositions)."
    },
    {
      id: "P_HIN_35", section: "hindi",
      q_hi: "'परोपकार' शब्द का सही संधि-विच्छेद है:",
      q_en: "What is the correct sandhi-vicched of 'परोपकार'?",
      options_hi: ["पर + उपकार", "परो + पकार", "पर + ओपकार", "प + रोपकार"],
      options_en: ["पर + उपकार", "परो + पकार", "पर + ओपकार", "प + रोपकार"],
      answer: 0,
      exp_hi: "पर + उपकार = परोपकार (अ + उ = ओ, गुण स्वर संधि)।",
      exp_en: "पर + उपकार = परोपकार (Gun Swar Sandhi)."
    },
    {
      id: "P_HIN_36", section: "hindi",
      q_hi: "'आकाश' शब्द का पर्यायवाची शब्द है:",
      q_en: "Which word is a synonym of 'आकाश' (Sky)?",
      options_hi: ["गगन", "धरा", "अग्नि", "पवन"],
      options_en: ["गगन", "धरा", "अग्नि", "पवन"],
      answer: 0,
      exp_hi: "'गगन', 'नभ', 'अंबर' आकाश के पर्यायवाची हैं।",
      exp_en: "'गगन' means sky."
    },
    {
      id: "P_HIN_37", section: "hindi",
      q_hi: "'मौन पठन' (Silent Reading) का मुख्य उद्देश्य क्या है?",
      q_en: "What is the main objective of Silent Reading?",
      options_hi: [
        "ज़ोर-ज़ोर से चिल्लाना",
        "गहन अर्थ समझना और पढ़ने की गति बढ़ाना",
        "केवल सुंदर लिखना",
        "अक्षरों को जोड़कर बोलना"
      ],
      options_en: [
        "Shouting aloud",
        "Deep comprehension and improving reading speed",
        "Neat handwriting only",
        "Spelling aloud"
      ],
      answer: 1,
      exp_hi: "मौन पठन से पाठक तेज़ी से पढ़ते हुए अर्थ को गहराई से ग्रहण करता है।",
      exp_en: "Silent reading improves reading speed and deeper comprehension."
    },
    {
      id: "P_HIN_38", section: "hindi",
      q_hi: "'नवीन' शब्द का विलोम शब्द क्या है?",
      q_en: "What is the antonym of 'नवीन'?",
      options_hi: ["नया", "प्राचीन", "ताज़ा", "आधुनिक"],
      options_en: ["नया", "प्राचीन", "ताज़ा", "आधुनिक"],
      answer: 1,
      exp_hi: "'नवीन' (नया) का विलोम 'प्राचीन' (पुराना) होता है।",
      exp_en: "The opposite of 'नवीन' (new) is 'प्राचीन' (ancient/old)."
    },
    {
      id: "P_HIN_39", section: "hindi",
      q_hi: "'कान भरना' मुहावरे का सही अर्थ क्या है?",
      q_en: "What does the idiom 'कान भरना' mean?",
      options_hi: ["दवा डालना", "चुगली करना", "कम सुनाई देना", "प्रशंसा करना"],
      options_en: ["Putting medicine", "Backbiting / poisoning someone's mind", "Hard of hearing", "Praising"],
      answer: 1,
      exp_hi: "'कान भरना' का अर्थ किसी के विरुद्ध चुगली करना या भड़काना होता है।",
      exp_en: "It means backbiting or whispering complaints against someone."
    },
    {
      id: "P_HIN_40", section: "hindi",
      q_hi: "हिन्दी दिवस प्रतिवर्ष कब मनाया जाता है?",
      q_en: "When is Hindi Diwas celebrated every year?",
      options_hi: ["14 सितंबर", "15 अगस्त", "26 जनवरी", "2 अक्टूबर"],
      options_en: ["14 September", "15 August", "26 January", "2 October"],
      answer: 0,
      exp_hi: "14 सितंबर 1949 को हिन्दी को राजभाषा का दर्जा मिला, इसलिए यह दिन हिन्दी दिवस के रूप में मनाया जाता है।",
      exp_en: "Hindi Diwas is observed on 14 September every year."
    },

    // ==================== ENGLISH EXTRA (30: 11–40) ====================
    {
      id: "P_ENG_11", section: "english",
      q_hi: "Choose the correct plural of 'Tooth':",
      q_en: "Choose the correct plural of 'Tooth':",
      options_hi: ["Tooths", "Teeth", "Teeths", "Toothes"],
      options_en: ["Tooths", "Teeth", "Teeths", "Toothes"],
      answer: 1,
      exp_hi: "'Tooth' का irregular plural 'Teeth' होता है।",
      exp_en: "The plural form of 'Tooth' is 'Teeth'."
    },
    {
      id: "P_ENG_12", section: "english",
      q_hi: "Fill in the blank: The sun ___ in the east.",
      q_en: "Fill in the blank: The sun ___ in the east.",
      options_hi: ["rise", "rises", "rising", "rose"],
      options_en: ["rise", "rises", "rising", "rose"],
      answer: 1,
      exp_hi: "शाश्वत सत्य (universal truth) के लिए Simple Present ('rises') का प्रयोग होता है।",
      exp_en: "Universal truths take the simple present tense: 'rises'."
    },
    {
      id: "P_ENG_13", section: "english",
      q_hi: "Choose the antonym of 'Hot':",
      q_en: "Choose the antonym of 'Hot':",
      options_hi: ["Warm", "Cold", "Bright", "Dry"],
      options_en: ["Warm", "Cold", "Bright", "Dry"],
      answer: 1,
      exp_hi: "'Hot' का विलोम 'Cold' होता है।",
      exp_en: "The opposite of 'Hot' is 'Cold'."
    },
    {
      id: "P_ENG_14", section: "english",
      q_hi: "Choose the synonym of 'Quick':",
      q_en: "Choose the synonym of 'Quick':",
      options_hi: ["Slow", "Fast", "Heavy", "Quiet"],
      options_en: ["Slow", "Fast", "Heavy", "Quiet"],
      answer: 1,
      exp_hi: "'Quick' और 'Fast' दोनों का अर्थ तेज़ होता है।",
      exp_en: "'Fast' is a synonym of 'Quick'."
    },
    {
      id: "P_ENG_15", section: "english",
      q_hi: "Identify the adjective: 'She has a red balloon.'",
      q_en: "Identify the adjective: 'She has a red balloon.'",
      options_hi: ["She", "has", "red", "balloon"],
      options_en: ["She", "has", "red", "balloon"],
      answer: 2,
      exp_hi: "'red' गुब्बारे (noun) की विशेषता बताता है, अतः यह adjective है।",
      exp_en: "'red' describes the noun 'balloon', so it is an adjective."
    },
    {
      id: "P_ENG_16", section: "english",
      q_hi: "Choose the correct article: ___ Ganga is a sacred river.",
      q_en: "Choose the correct article: ___ Ganga is a sacred river.",
      options_hi: ["A", "An", "The", "No article"],
      options_en: ["A", "An", "The", "No article"],
      answer: 2,
      exp_hi: "नदियों के नाम के पहले 'The' का प्रयोग होता है।",
      exp_en: "Definite article 'The' is used before names of rivers."
    },
    {
      id: "P_ENG_17", section: "english",
      q_hi: "Choose the past tense of 'Write':",
      q_en: "Choose the past tense of 'Write':",
      options_hi: ["Writed", "Wrote", "Written", "Writing"],
      options_en: ["Writed", "Wrote", "Written", "Writing"],
      answer: 1,
      exp_hi: "'Write' का simple past रूप 'Wrote' होता है।",
      exp_en: "The simple past of 'Write' is 'Wrote'."
    },
    {
      id: "P_ENG_18", section: "english",
      q_hi: "Choose the correct preposition: The cat is ___ the table.",
      q_en: "Choose the correct preposition: The cat is ___ the table.",
      options_hi: ["under", "of", "from", "since"],
      options_en: ["under", "of", "from", "since"],
      answer: 0,
      exp_hi: "मेज़ के नीचे स्थिति दर्शाने के लिए 'under' प्रयुक्त होता है।",
      exp_en: "'under' indicates position below the table."
    },
    {
      id: "P_ENG_19", section: "english",
      q_hi: "Choose the correctly spelled word:",
      q_en: "Choose the correctly spelled word:",
      options_hi: ["Recieve", "Receive", "Receve", "Recive"],
      options_en: ["Recieve", "Receive", "Receve", "Recive"],
      answer: 1,
      exp_hi: "सही वर्तनी 'Receive' ('i before e except after c') है।",
      exp_en: "The correct spelling is 'Receive'."
    },
    {
      id: "P_ENG_20", section: "english",
      q_hi: "Choose the feminine gender of 'Lion':",
      q_en: "Choose the feminine gender of 'Lion':",
      options_hi: ["Liones", "Lioness", "Lady Lion", "Tigress"],
      options_en: ["Liones", "Lioness", "Lady Lion", "Tigress"],
      answer: 1,
      exp_hi: "'Lion' का स्त्रीलिंग 'Lioness' होता है।",
      exp_en: "The feminine form of 'Lion' is 'Lioness'."
    },
    {
      id: "P_ENG_21", section: "english",
      q_hi: "Which is a proper noun?",
      q_en: "Which of the following is a proper noun?",
      options_hi: ["city", "river", "India", "book"],
      options_en: ["city", "river", "India", "book"],
      answer: 2,
      exp_hi: "'India' एक विशेष देश का नाम है, इसलिए Proper Noun है।",
      exp_en: "'India' is the specific name of a country, so it is a proper noun."
    },
    {
      id: "P_ENG_22", section: "english",
      q_hi: "Choose the correct pronoun: ___ are my best friends.",
      q_en: "Choose the correct pronoun: ___ are my best friends.",
      options_hi: ["He", "She", "They", "It"],
      options_en: ["He", "She", "They", "It"],
      answer: 2,
      exp_hi: "बहुवचन क्रिया 'are' के साथ 'They' प्रयुक्त होगा।",
      exp_en: "'They' matches the plural verb 'are'."
    },
    {
      id: "P_ENG_23", section: "english",
      q_hi: "Choose the plural of 'Mouse':",
      q_en: "Choose the plural of 'Mouse':",
      options_hi: ["Mouses", "Mice", "Mices", "Mousees"],
      options_en: ["Mouses", "Mice", "Mices", "Mousees"],
      answer: 1,
      exp_hi: "'Mouse' का बहुवचन 'Mice' होता है।",
      exp_en: "The irregular plural of 'Mouse' is 'Mice'."
    },
    {
      id: "P_ENG_24", section: "english",
      q_hi: "Choose the antonym of 'Big':",
      q_en: "Choose the antonym of 'Big':",
      options_hi: ["Large", "Huge", "Small", "Tall"],
      options_en: ["Large", "Huge", "Small", "Tall"],
      answer: 2,
      exp_hi: "'Big' का विलोम 'Small' होता है।",
      exp_en: "The opposite of 'Big' is 'Small'."
    },
    {
      id: "P_ENG_25", section: "english",
      q_hi: "How many vowels are there in the English alphabet?",
      q_en: "How many vowels are there in the English alphabet?",
      options_hi: ["4", "5", "6", "7"],
      options_en: ["4", "5", "6", "7"],
      answer: 1,
      exp_hi: "अंग्रेज़ी में 5 vowels (A, E, I, O, U) होते हैं।",
      exp_en: "There are 5 vowels in English: A, E, I, O, U."
    },
    {
      id: "P_ENG_26", section: "english",
      q_hi: "Choose the correct helping verb: She ___ playing in the garden.",
      q_en: "Choose the correct helping verb: She ___ playing in the garden.",
      options_hi: ["am", "is", "are", "were"],
      options_en: ["am", "is", "are", "were"],
      answer: 1,
      exp_hi: "एकवचन 'She' के साथ Present Continuous में 'is' आता है।",
      exp_en: "'She' takes the singular helping verb 'is'."
    },
    {
      id: "P_ENG_27", section: "english",
      q_hi: "Choose the synonym of 'Begin':",
      q_en: "Choose the synonym of 'Begin':",
      options_hi: ["End", "Start", "Stop", "Close"],
      options_en: ["End", "Start", "Stop", "Close"],
      answer: 1,
      exp_hi: "'Begin' का समानार्थी 'Start' होता है।",
      exp_en: "'Start' is a synonym of 'Begin'."
    },
    {
      id: "P_ENG_28", section: "english",
      q_hi: "Which punctuation mark ends a question sentence?",
      q_en: "Which punctuation mark ends a question sentence?",
      options_hi: ["Full stop (.)", "Comma (,)", "Question mark (?)", "Exclamation mark (!)"],
      options_en: ["Full stop (.)", "Comma (,)", "Question mark (?)", "Exclamation mark (!)"],
      answer: 2,
      exp_hi: "प्रश्नवाचक वाक्य के अंत में '?' लगाया जाता है।",
      exp_en: "Every interrogative sentence ends with a question mark (?)."
    },
    {
      id: "P_ENG_29", section: "english",
      q_hi: "Choose the correct comparative form of 'Good':",
      q_en: "Choose the correct comparative degree of 'Good':",
      options_hi: ["Gooder", "More good", "Better", "Best"],
      options_en: ["Gooder", "More good", "Better", "Best"],
      answer: 2,
      exp_hi: "Good – Better – Best।",
      exp_en: "The comparative form of 'Good' is 'Better'."
    },
    {
      id: "P_ENG_30", section: "english",
      q_hi: "Choose the superlative degree of 'Tall':",
      q_en: "Choose the superlative degree of 'Tall':",
      options_hi: ["Taller", "Tallest", "More tall", "Most tall"],
      options_en: ["Taller", "Tallest", "More tall", "Most tall"],
      answer: 1,
      exp_hi: "Tall – Taller – Tallest।",
      exp_en: "The superlative form of 'Tall' is 'Tallest'."
    },
    {
      id: "P_ENG_31", section: "english",
      q_hi: "Fill in the blank: I bought ___ umbrella yesterday.",
      q_en: "Fill in the blank: I bought ___ umbrella yesterday.",
      options_hi: ["a", "an", "the", "no article"],
      options_en: ["a", "an", "the", "no article"],
      answer: 1,
      exp_hi: "'umbrella' की शुरुआत स्वर ध्वनि (अ) से होती है, इसलिए 'an' आएगा।",
      exp_en: "'umbrella' starts with a vowel sound, so 'an' is used."
    },
    {
      id: "P_ENG_32", section: "english",
      q_hi: "Choose the opposite of 'Early':",
      q_en: "Choose the opposite of 'Early':",
      options_hi: ["Soon", "Fast", "Late", "Quick"],
      options_en: ["Soon", "Fast", "Late", "Quick"],
      answer: 2,
      exp_hi: "'Early' (जल्दी) का विलोम 'Late' (देर से) होता है।",
      exp_en: "The opposite of 'Early' is 'Late'."
    },
    {
      id: "P_ENG_33", section: "english",
      q_hi: "What is the past tense of 'Eat'?",
      q_en: "What is the past tense of 'Eat'?",
      options_hi: ["Eated", "Ate", "Eaten", "Eating"],
      options_en: ["Eated", "Ate", "Eaten", "Eating"],
      answer: 1,
      exp_hi: "'Eat' का simple past रूप 'Ate' होता है।",
      exp_en: "The past tense of 'Eat' is 'Ate'."
    },
    {
      id: "P_ENG_34", section: "english",
      q_hi: "Identify the adverb: 'He speaks politely.'",
      q_en: "Identify the adverb: 'He speaks politely.'",
      options_hi: ["He", "speaks", "politely", "none"],
      options_en: ["He", "speaks", "politely", "none"],
      answer: 2,
      exp_hi: "'politely' बताता है कि वह कैसे बोलता है, अतः यह adverb है।",
      exp_en: "'politely' modifies the verb 'speaks', making it an adverb."
    },
    {
      id: "P_ENG_35", section: "english",
      q_hi: "Phonics method helps primary children mainly in:",
      q_en: "The Phonics method helps primary children mainly in:",
      options_hi: [
        "Memorizing long essays",
        "Connecting letters with their sounds for reading",
        "Solving math sums",
        "Drawing maps"
      ],
      options_en: [
        "Memorizing long essays",
        "Connecting letters with their sounds for reading",
        "Solving math sums",
        "Drawing maps"
      ],
      answer: 1,
      exp_hi: "Phonics बच्चों को अक्षरों और ध्वनियों (letter-sound relationship) को जोड़कर पढ़ना सिखाता है।",
      exp_en: "Phonics teaches reading by linking letters to their sounds."
    },
    {
      id: "P_ENG_36", section: "english",
      q_hi: "Choose the plural of 'Leaf':",
      q_en: "Choose the plural of 'Leaf':",
      options_hi: ["Leafs", "Leaves", "Leafes", "Leavs"],
      options_en: ["Leafs", "Leaves", "Leafes", "Leavs"],
      answer: 1,
      exp_hi: "'f' पर समाप्त होने वाले कई शब्दों में बहुवचन '-ves' होता है: Leaf → Leaves।",
      exp_en: "The plural of 'Leaf' is 'Leaves'."
    },
    {
      id: "P_ENG_37", section: "english",
      q_hi: "Choose the correct preposition: We go to school ___ bus.",
      q_en: "Choose the correct preposition: We go to school ___ bus.",
      options_hi: ["in", "by", "on", "at"],
      options_en: ["in", "by", "on", "at"],
      answer: 1,
      exp_hi: "यातायात के साधन के लिए 'by' (by bus, by train) का प्रयोग होता है।",
      exp_en: "We use 'by' with modes of transport ('by bus')."
    },
    {
      id: "P_ENG_38", section: "english",
      q_hi: "Choose the synonym of 'Smart':",
      q_en: "Choose the synonym of 'Smart':",
      options_hi: ["Clever", "Dull", "Weak", "Sad"],
      options_en: ["Clever", "Dull", "Weak", "Sad"],
      answer: 0,
      exp_hi: "'Smart' और 'Clever' समानार्थी शब्द हैं।",
      exp_en: "'Clever' means the same as 'Smart'."
    },
    {
      id: "P_ENG_39", section: "english",
      q_hi: "Which is a silent-letter word?",
      q_en: "In which word is the letter 'K' silent?",
      options_hi: ["Kite", "King", "Knife", "Key"],
      options_en: ["Kite", "King", "Knife", "Key"],
      answer: 2,
      exp_hi: "'Knife' में 'K' silent होता है।",
      exp_en: "In 'Knife', the initial letter 'K' is silent."
    },
    {
      id: "P_ENG_40", section: "english",
      q_hi: "What is the rhyming word for 'Light'?",
      q_en: "Choose the word that rhymes with 'Light':",
      options_hi: ["Lift", "Bright", "Late", "List"],
      options_en: ["Lift", "Bright", "Late", "List"],
      answer: 1,
      exp_hi: "'Light' और 'Bright' की अंतिम ध्वनि समान है।",
      exp_en: "'Bright' rhymes with 'Light'."
    },

    // ==================== MATHS EXTRA (30: 11–40) ====================
    {
      id: "P_MAT_11", section: "maths",
      q_hi: "7,289 में अंक '7' का स्थानीय मान क्या है?",
      q_en: "What is the place value of '7' in 7,289?",
      options_hi: ["70", "700", "7,000", "7"],
      options_en: ["70", "700", "7,000", "7"],
      answer: 2,
      exp_hi: "7 हज़ार के स्थान पर है, इसलिए इसका स्थानीय मान 7,000 है।",
      exp_en: "7 is in the thousands place, so its place value is 7,000."
    },
    {
      id: "P_MAT_12", section: "maths",
      q_hi: "एक वर्ग की भुजा 9 सेमी है। इसका क्षेत्रफल क्या होगा?",
      q_en: "The side of a square is 9 cm. What is its area?",
      options_hi: ["18 वर्ग सेमी", "36 वर्ग सेमी", "81 वर्ग सेमी", "72 वर्ग सेमी"],
      options_en: ["18 sq cm", "36 sq cm", "81 sq cm", "72 sq cm"],
      answer: 2,
      exp_hi: "वर्ग का क्षेत्रफल = भुजा × भुजा = 9 × 9 = 81 वर्ग सेमी।",
      exp_en: "Area of square = side × side = 9 × 9 = 81 sq cm."
    },
    {
      id: "P_MAT_13", section: "maths",
      q_hi: "15 × 12 का मान क्या होगा?",
      q_en: "What is 15 × 12?",
      options_hi: ["160", "170", "180", "190"],
      options_en: ["160", "170", "180", "190"],
      answer: 2,
      exp_hi: "15 × 12 = 180।",
      exp_en: "15 × 12 = 180."
    },
    {
      id: "P_MAT_14", section: "maths",
      q_hi: "1 किलोमीटर में कितने मीटर होते हैं?",
      q_en: "How many meters are there in 1 kilometer?",
      options_hi: ["100 मीटर", "500 मीटर", "1,000 मीटर", "10,000 मीटर"],
      options_en: ["100 m", "500 m", "1,000 m", "10,000 m"],
      answer: 2,
      exp_hi: "1 किमी = 1,000 मीटर।",
      exp_en: "1 km = 1,000 meters."
    },
    {
      id: "P_MAT_15", section: "maths",
      q_hi: "2/5 + 1/5 का मान क्या है?",
      q_en: "What is 2/5 + 1/5?",
      options_hi: ["3/10", "3/5", "2/5", "1/5"],
      options_en: ["3/10", "3/5", "2/5", "1/5"],
      answer: 1,
      exp_hi: "समान हर होने पर अंश जुड़ते हैं: (2 + 1)/5 = 3/5।",
      exp_en: "With the same denominator: (2+1)/5 = 3/5."
    },
    {
      id: "P_MAT_16", section: "maths",
      q_hi: "सबसे बड़ी 3 अंकों की संख्या कौन सी है?",
      q_en: "Which is the largest 3-digit number?",
      options_hi: ["900", "990", "999", "1000"],
      options_en: ["900", "990", "999", "1000"],
      answer: 2,
      exp_hi: "तीन अंकों की सबसे बड़ी संख्या 999 होती है।",
      exp_en: "The largest 3-digit number is 999."
    },
    {
      id: "P_MAT_17", section: "maths",
      q_hi: "रोमन अंक 'XLV' का मान क्या है?",
      q_en: "What is the value of the Roman numeral 'XLV'?",
      options_hi: ["35", "45", "55", "65"],
      options_en: ["35", "45", "55", "65"],
      answer: 1,
      exp_hi: "XL = 40 और V = 5; अतः XLV = 45।",
      exp_en: "XL (40) + V (5) = 45."
    },
    {
      id: "P_MAT_18", section: "maths",
      q_hi: "6 और 8 का लघुत्तम समापवर्त्य (LCM) क्या है?",
      q_en: "What is the LCM of 6 and 8?",
      options_hi: ["12", "18", "24", "48"],
      options_en: ["12", "18", "24", "48"],
      answer: 2,
      exp_hi: "6 और 8 का सबसे छोटा समान गुणज 24 है।",
      exp_en: "The least common multiple of 6 and 8 is 24."
    },
    {
      id: "P_MAT_19", section: "maths",
      q_hi: "समकोण (Right Angle) का माप कितने डिग्री होता है?",
      q_en: "What is the measure of a right angle?",
      options_hi: ["45°", "60°", "90°", "180°"],
      options_en: ["45°", "60°", "90°", "180°"],
      answer: 2,
      exp_hi: "समकोण ठीक 90° का होता है।",
      exp_en: "A right angle measures exactly 90°."
    },
    {
      id: "P_MAT_20", section: "maths",
      q_hi: "एक दर्जन केले का मूल्य ₹60 है, तो 1 केले का मूल्य क्या होगा?",
      q_en: "If 1 dozen bananas cost ₹60, what is the cost of 1 banana?",
      options_hi: ["₹4", "₹5", "₹6", "₹10"],
      options_en: ["₹4", "₹5", "₹6", "₹10"],
      answer: 1,
      exp_hi: "1 दर्जन = 12 केले; 60 ÷ 12 = ₹5 प्रति केला।",
      exp_en: "1 dozen = 12; ₹60 ÷ 12 = ₹5 per banana."
    },
    {
      id: "P_MAT_21", section: "maths",
      q_hi: "200 का 25% कितना होगा?",
      q_en: "What is 25% of 200?",
      options_hi: ["25", "40", "50", "75"],
      options_en: ["25", "40", "50", "75"],
      answer: 2,
      exp_hi: "(25/100) × 200 = 50।",
      exp_en: "(25/100) × 200 = 50."
    },
    {
      id: "P_MAT_22", section: "maths",
      q_hi: "144 का वर्गमूल (Square Root) क्या है?",
      q_en: "What is the square root of 144?",
      options_hi: ["10", "11", "12", "14"],
      options_en: ["10", "11", "12", "14"],
      answer: 2,
      exp_hi: "12 × 12 = 144, अतः √144 = 12।",
      exp_en: "12 × 12 = 144, so √144 = 12."
    },
    {
      id: "P_MAT_23", section: "maths",
      q_hi: "एक चतुर्भुज (Quadrilateral) के चारों कोणों का योग कितना होता है?",
      q_en: "What is the sum of interior angles of a quadrilateral?",
      options_hi: ["180°", "270°", "360°", "540°"],
      options_en: ["180°", "270°", "360°", "540°"],
      answer: 2,
      exp_hi: "किसी भी चतुर्भुज के चारों अंतः कोणों का योग 360° होता है।",
      exp_en: "The interior angles of any quadrilateral sum to 360°."
    },
    {
      id: "P_MAT_24", section: "maths",
      q_hi: "2.5 किलोग्राम में कितने ग्राम होते हैं?",
      q_en: "How many grams are in 2.5 kilograms?",
      options_hi: ["250 ग्राम", "2000 ग्राम", "2500 ग्राम", "25000 ग्राम"],
      options_en: ["250 g", "2000 g", "2500 g", "25000 g"],
      answer: 2,
      exp_hi: "1 किग्रा = 1000 ग्राम ⇒ 2.5 किग्रा = 2500 ग्राम।",
      exp_en: "2.5 × 1000 = 2500 grams."
    },
    {
      id: "P_MAT_25", section: "maths",
      q_hi: "एक घन (Cube) में कुल कितने फलक (Faces) होते हैं?",
      q_en: "How many faces does a cube have?",
      options_hi: ["4", "6", "8", "12"],
      options_en: ["4", "6", "8", "12"],
      answer: 1,
      exp_hi: "एक घन में 6 फलक, 8 शीर्ष और 12 किनारे होते हैं।",
      exp_en: "A cube has 6 faces, 8 vertices, and 12 edges."
    },
    {
      id: "P_MAT_26", section: "maths",
      q_hi: "संख्याओं 10, 20, 30 का औसत (Average) क्या है?",
      q_en: "What is the average of 10, 20, and 30?",
      options_hi: ["15", "20", "25", "30"],
      options_en: ["15", "20", "25", "30"],
      answer: 1,
      exp_hi: "(10 + 20 + 30) / 3 = 60 / 3 = 20।",
      exp_en: "(10 + 20 + 30) ÷ 3 = 20."
    },
    {
      id: "P_MAT_27", section: "maths",
      q_hi: "यदि एक पेन की कीमत ₹12 है और आपने ₹100 का नोट दिया, तो कितने रुपये वापस मिलेंगे?",
      q_en: "If a pen costs ₹12 and you pay ₹100, how much change will you get?",
      options_hi: ["₹78", "₹82", "₹88", "₹92"],
      options_en: ["₹78", "₹82", "₹88", "₹92"],
      answer: 2,
      exp_hi: "100 - 12 = ₹88।",
      exp_en: "100 - 12 = ₹88."
    },
    {
      id: "P_MAT_28", section: "maths",
      q_hi: "100 ÷ 4 × 2 का मान क्या होगा? (BODMAS से)",
      q_en: "What is the value of 100 ÷ 4 × 2?",
      options_hi: ["12.5", "25", "50", "100"],
      options_en: ["12.5", "25", "50", "100"],
      answer: 2,
      exp_hi: "बाएँ से दाएँ: (100 ÷ 4) × 2 = 25 × 2 = 50।",
      exp_en: "Left to right: 25 × 2 = 50."
    },
    {
      id: "P_MAT_29", section: "maths",
      q_hi: "कौन सी संख्या 3 से पूरी तरह विभाजित होती है?",
      q_en: "Which number is completely divisible by 3?",
      options_hi: ["124", "135", "142", "151"],
      options_en: ["124", "135", "142", "151"],
      answer: 1,
      exp_hi: "135 के अंकों का योग 1+3+5 = 9 है, जो 3 से विभाज्य है।",
      exp_en: "Sum of digits of 135 is 9, which is divisible by 3."
    },
    {
      id: "P_MAT_30", section: "maths",
      q_hi: "एक लीप वर्ष (Leap Year) में कितने दिन होते हैं?",
      q_en: "How many days are there in a leap year?",
      options_hi: ["364", "365", "366", "367"],
      options_en: ["364", "365", "366", "367"],
      answer: 2,
      exp_hi: "लीप वर्ष में फरवरी 29 दिनों की होती है, इसलिए कुल 366 दिन होते हैं।",
      exp_en: "A leap year has 366 days (29 days in February)."
    },
    {
      id: "P_MAT_31", section: "maths",
      q_hi: "वैन हिले का सिद्धांत गणित की किस शाखा से संबंधित है?",
      q_en: "Van Hiele's theory is related to which branch of mathematics?",
      options_hi: ["बीजगणित", "ज्यामिति (Geometry)", "सांख्यिकी", "त्रिकोणमिति"],
      options_en: ["Algebra", "Geometry", "Statistics", "Trigonometry"],
      answer: 1,
      exp_hi: "वैन हिले ने बताया कि बच्चे ज्यामितीय आकृतियों को 5 स्तरों में समझते हैं।",
      exp_en: "Van Hiele's levels describe how learners develop geometric thinking."
    },
    {
      id: "P_MAT_32", section: "maths",
      q_hi: "एक वृत्त की त्रिज्या 7 सेमी है, तो उसका व्यास (Diameter) कितना होगा?",
      q_en: "If the radius of a circle is 7 cm, what is its diameter?",
      options_hi: ["7 सेमी", "14 सेमी", "21 सेमी", "44 सेमी"],
      options_en: ["7 cm", "14 cm", "21 cm", "44 cm"],
      answer: 1,
      exp_hi: "व्यास = 2 × त्रिज्या = 2 × 7 = 14 सेमी।",
      exp_en: "Diameter = 2 × radius = 14 cm."
    },
    {
      id: "P_MAT_33", section: "maths",
      q_hi: "1 से 10 तक की सभी प्राकृत संख्याओं का योग क्या है?",
      q_en: "What is the sum of natural numbers from 1 to 10?",
      options_hi: ["45", "50", "55", "60"],
      options_en: ["45", "50", "55", "60"],
      answer: 2,
      exp_hi: "सूत्र n(n+1)/2 = 10 × 11 / 2 = 55।",
      exp_en: "Using n(n+1)/2 = 10 × 11 / 2 = 55."
    },
    {
      id: "P_MAT_34", section: "maths",
      q_hi: "5 घंटे का 20% कितना समय होगा?",
      q_en: "What is 20% of 5 hours?",
      options_hi: ["30 मिनट", "1 घंटा", "1.5 घंटा", "2 घंटे"],
      options_en: ["30 minutes", "1 hour", "1.5 hours", "2 hours"],
      answer: 1,
      exp_hi: "(20/100) × 5 = 1 घंटा।",
      exp_en: "20% of 5 hours is 1 hour."
    },
    {
      id: "P_MAT_35", section: "maths",
      q_hi: "0.75 को साधारण भिन्न के रूप में कैसे लिखेंगे?",
      q_en: "How is 0.75 written as a simplified fraction?",
      options_hi: ["1/4", "1/2", "3/4", "3/5"],
      options_en: ["1/4", "1/2", "3/4", "3/5"],
      answer: 2,
      exp_hi: "0.75 = 75/100 = 3/4।",
      exp_en: "0.75 = 75/100 = 3/4."
    },
    {
      id: "P_MAT_36", section: "maths",
      q_hi: "एक न्यून कोण (Acute Angle) का माप होता है:",
      q_en: "An acute angle always measures:",
      options_hi: ["90° से कम", "ठीक 90°", "90° से अधिक", "180°"],
      options_en: ["Less than 90°", "Exactly 90°", "More than 90°", "180°"],
      answer: 0,
      exp_hi: "0° से अधिक और 90° से कम माप वाले कोण न्यून कोण कहलाते हैं।",
      exp_en: "Acute angles are strictly between 0° and 90°."
    },
    {
      id: "P_MAT_37", section: "maths",
      q_hi: "एक वर्ग का परिमाप 36 सेमी है, तो उसकी एक भुजा की लंबाई होगी:",
      q_en: "If the perimeter of a square is 36 cm, what is its side length?",
      options_hi: ["6 सेमी", "8 सेमी", "9 सेमी", "12 सेमी"],
      options_en: ["6 cm", "8 cm", "9 cm", "12 cm"],
      answer: 2,
      exp_hi: "भुजा = परिमाप ÷ 4 = 36 ÷ 4 = 9 सेमी।",
      exp_en: "Side = Perimeter ÷ 4 = 36 ÷ 4 = 9 cm."
    },
    {
      id: "P_MAT_38", section: "maths",
      q_hi: "3 लीटर 500 मिलीलीटर में कुल कितने मिलीलीटर होते हैं?",
      q_en: "How many milliliters are in 3 liters 500 milliliters?",
      options_hi: ["350 मिली", "3050 मिली", "3500 मिली", "35000 मिली"],
      options_en: ["350 ml", "3050 ml", "3500 ml", "35000 ml"],
      answer: 2,
      exp_hi: "3 × 1000 + 500 = 3500 मिलीलीटर।",
      exp_en: "3 × 1000 + 500 = 3500 ml."
    },
    {
      id: "P_MAT_39", section: "maths",
      q_hi: "किसी भी संख्या को शून्य (0) से गुणा करने पर क्या प्राप्त होता है?",
      q_en: "Multiplying any number by zero (0) gives:",
      options_hi: ["वही संख्या", "1", "0", "अनंत"],
      options_en: ["The same number", "1", "0", "Infinity"],
      answer: 2,
      exp_hi: "a × 0 = 0 (शून्य का गुणन नियम)।",
      exp_en: "Any number multiplied by 0 equals 0."
    },
    {
      id: "P_MAT_40", section: "maths",
      q_hi: "6, 12, 18, 24, ___ श्रृंखला की अगली संख्या क्या होगी?",
      q_en: "What is the next number in the pattern: 6, 12, 18, 24, ___?",
      options_hi: ["28", "30", "32", "36"],
      options_en: ["28", "30", "32", "36"],
      answer: 1,
      exp_hi: "यह 6 का पहाड़ा है (+6 पैटर्न), अतः अगली संख्या 24 + 6 = 30 होगी।",
      exp_en: "Each term increases by 6, so 24 + 6 = 30."
    },

    // ==================== EVS EXTRA (30: 11–40) ====================
    {
      id: "P_EVS_11", section: "evs",
      q_hi: "विटामिन 'A' की कमी से कौन सा रोग होता है?",
      q_en: "Deficiency of Vitamin A causes:",
      options_hi: ["स्कर्वी", "रतौंधी (Night Blindness)", "बेरी-बेरी", "रिकेट्स"],
      options_en: ["Scurvy", "Night Blindness", "Beriberi", "Rickets"],
      answer: 1,
      exp_hi: "विटामिन A आँखों के लिए आवश्यक है; इसकी कमी से रतौंधी रोग होता है।",
      exp_en: "Vitamin A deficiency leads to night blindness."
    },
    {
      id: "P_EVS_12", section: "evs",
      q_hi: "विटामिन 'D' का सबसे अच्छा प्राकृतिक स्रोत क्या है?",
      q_en: "Which is the best natural source of Vitamin D?",
      options_hi: ["सूर्य का प्रकाश", "चावल", "नमक", "शक्कर"],
      options_en: ["Sunlight", "Rice", "Salt", "Sugar"],
      answer: 0,
      exp_hi: "सुबह की धूप (सूर्य का प्रकाश) से त्वचा विटामिन D बनाती है।",
      exp_en: "Sunlight triggers Vitamin D synthesis in the skin."
    },
    {
      id: "P_EVS_13", section: "evs",
      q_hi: "मलेरिया रोग किस मच्छर के काटने से फैलता है?",
      q_en: "Malaria is spread by the bite of which mosquito?",
      options_hi: ["एडीज़ मच्छर", "मादा एनोफिलीज़ मच्छर", "क्यूलेक्स मच्छर", "घरेलू मक्खी"],
      options_en: ["Aedes mosquito", "Female Anopheles mosquito", "Culex mosquito", "Housefly"],
      answer: 1,
      exp_hi: "मलेरिया मादा एनोफिलीज़ मच्छर से फैलता है।",
      exp_en: "Female Anopheles mosquitoes transmit malaria."
    },
    {
      id: "P_EVS_14", section: "evs",
      q_hi: "'चिपको आंदोलन' किसके संरक्षण से संबंधित था?",
      q_en: "The Chipko Movement was associated with conserving:",
      options_hi: ["पेड़ एवं वन", "खनिज", "कोयला", "सड़क"],
      options_en: ["Trees and forests", "Minerals", "Coal", "Roads"],
      answer: 0,
      exp_hi: "सुंदरलाल बहुगुणा के नेतृत्व में चिपको आंदोलन पेड़ों को कटने से बचाने के लिए चलाया गया था।",
      exp_en: "The Chipko Movement protected trees and forests from being cut down."
    },
    {
      id: "P_EVS_15", section: "evs",
      q_hi: "पृथ्वी दिवस (Earth Day) कब मनाया जाता है?",
      q_en: "When is Earth Day celebrated?",
      options_hi: ["22 मार्च", "22 अप्रैल", "5 जून", "16 सितंबर"],
      options_en: ["22 March", "22 April", "5 June", "16 September"],
      answer: 1,
      exp_hi: "पृथ्वी दिवस प्रतिवर्ष 22 अप्रैल को मनाया जाता है।",
      exp_en: "Earth Day is celebrated every year on 22 April."
    },
    {
      id: "P_EVS_16", section: "evs",
      q_hi: "भारत का राष्ट्रीय पक्षी कौन सा है?",
      q_en: "Which is the national bird of India?",
      options_hi: ["तोता", "मोर", "कबूतर", "गरुड़"],
      options_en: ["Parrot", "Peacock", "Pigeon", "Eagle"],
      answer: 1,
      exp_hi: "भारत का राष्ट्रीय पक्षी मोर (Indian Peacock) है।",
      exp_en: "The Indian Peacock is the national bird of India."
    },
    {
      id: "P_EVS_17", section: "evs",
      q_hi: "भारत का राष्ट्रीय पशु कौन सा है?",
      q_en: "Which is the national animal of India?",
      options_hi: ["शेर", "हाथी", "बाघ (Bengal Tiger)", "हिरण"],
      options_en: ["Lion", "Elephant", "Bengal Tiger", "Deer"],
      answer: 2,
      exp_hi: "रॉयल बंगाल टाइगर (बाघ) भारत का राष्ट्रीय पशु है।",
      exp_en: "The Bengal Tiger is India's national animal."
    },
    {
      id: "P_EVS_18", section: "evs",
      q_hi: "ओजोन परत हमें किससे बचाती है?",
      q_en: "What does the Ozone layer protect us from?",
      options_hi: ["तेज़ हवा से", "पराबैंगनी (UV) किरणों से", "वर्षा से", "धूल से"],
      options_en: ["Strong winds", "Ultraviolet (UV) rays", "Rain", "Dust"],
      answer: 1,
      exp_hi: "ओजोन परत सूर्य की हानिकारक पराबैंगनी (UV) किरणों को सोख लेती है।",
      exp_en: "The ozone layer absorbs harmful ultraviolet radiation from the sun."
    },
    {
      id: "P_EVS_19", section: "evs",
      q_hi: "खेजड़ी का पेड़ मुख्य रूप से भारत के किस राज्य में पाया जाता है?",
      q_en: "The Khejri tree is primarily found in which Indian state?",
      options_hi: ["राजस्थान", "केरल", "असम", "हिमाचल प्रदेश"],
      options_en: ["Rajasthan", "Kerala", "Assam", "Himachal Pradesh"],
      answer: 0,
      exp_hi: "खेजड़ी राजस्थान का राज्य वृक्ष है जो कम पानी में रेगिस्तान में उगता है।",
      exp_en: "Khejri is the state tree of Rajasthan, adapted to desert climates."
    },
    {
      id: "P_EVS_20", section: "evs",
      q_hi: "कौन सा पौधा कीटों का भक्षण करता है (कीटभक्षी पौधा)?",
      q_en: "Which of the following is an insectivorous (carnivorous) plant?",
      options_hi: ["गुलाब", "घटपर्णी (Pitcher Plant)", "तुलसी", "नीम"],
      options_en: ["Rose", "Pitcher Plant (Nepenthes)", "Tulsi", "Neem"],
      answer: 1,
      exp_hi: "घटपर्णी (Pitcher Plant/Nepenthes) नाइट्रोजन की पूर्ति के लिए छोटे कीड़े पकड़ता है।",
      exp_en: "The Pitcher Plant traps insects to obtain nitrogen."
    },
    {
      id: "P_EVS_21", section: "evs",
      q_hi: "गिर राष्ट्रीय उद्यान (गुजरात) किसके लिए प्रसिद्ध है?",
      q_en: "Gir National Park in Gujarat is famous for:",
      options_hi: ["एशियाई शेर", "बर्फ के तेंदुए", "कंगारू", "गैंडा"],
      options_en: ["Asiatic Lion", "Snow Leopard", "Kangaroo", "Rhinoceros"],
      answer: 0,
      exp_hi: "गुजरात का गिर राष्ट्रीय उद्यान एशियाई शेरों का प्राकृतिक आवास है।",
      exp_en: "Gir National Park is home to the Asiatic Lion."
    },
    {
      id: "P_EVS_22", section: "evs",
      q_hi: "हमारे शरीर में रक्त की कमी से होने वाला रोग 'एनीमिया' किस तत्व की कमी से होता है?",
      q_en: "Anemia is caused by the deficiency of which mineral?",
      options_hi: ["कैल्शियम", "आयरन (लौह)", "आयोडीन", "सोडियम"],
      options_en: ["Calcium", "Iron", "Iodine", "Sodium"],
      answer: 1,
      exp_hi: "आयरन (लौह तत्व) की कमी से हीमोग्लोबिन घटता है और एनीमिया होता है।",
      exp_en: "Iron deficiency causes anemia due to low hemoglobin."
    },
    {
      id: "P_EVS_23", section: "evs",
      q_hi: "घेंघा (Goitre) रोग किसकी कमी से होता है?",
      q_en: "Goitre is caused by the deficiency of:",
      options_hi: ["आयरन", "आयोडीन", "विटामिन C", "पोटैशियम"],
      options_en: ["Iron", "Iodine", "Vitamin C", "Potassium"],
      answer: 1,
      exp_hi: "आयोडीन की कमी से गले की थायरॉयड ग्रंथि बढ़ जाती है जिसे घेंघा कहते हैं।",
      exp_en: "Iodine deficiency leads to goitre."
    },
    {
      id: "P_EVS_24", section: "evs",
      q_hi: "पौधों में वाष्पोत्सर्जन (Transpiration) किस अंग द्वारा होता है?",
      q_en: "Transpiration in plants mainly occurs through:",
      options_hi: ["जड़ें", "पत्तियाँ (रंध्र / Stomata)", "बीज", "फल"],
      options_en: ["Roots", "Leaves (Stomata)", "Seeds", "Fruits"],
      answer: 1,
      exp_hi: "पत्तियों पर स्थित सूक्ष्म रंध्रों (Stomata) से जल वाष्प बनकर बाहर निकलता है।",
      exp_en: "Water vapor escapes mainly through stomata on leaves."
    },
    {
      id: "P_EVS_25", section: "evs",
      q_hi: "मधुमक्खी पालन (Beekeeping) को क्या कहा जाता है?",
      q_en: "What is beekeeping scientifically called?",
      options_hi: ["सेरीकल्चर", "एपीकल्चर (Apiculture)", "पिसीकल्चर", "फ्लोरीकल्चर"],
      options_en: ["Sericulture", "Apiculture", "Pisciculture", "Floriculture"],
      answer: 1,
      exp_hi: "मधुमक्खी पालन को एपीकल्चर (Apiculture) कहते हैं।",
      exp_en: "Beekeeping is called apiculture."
    },
    {
      id: "P_EVS_26", section: "evs",
      q_hi: "वायुमंडल में कौन सी गैस सबसे अधिक मात्रा में पाई जाती है?",
      q_en: "Which gas makes up the largest share of Earth's atmosphere?",
      options_hi: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "हीलियम"],
      options_en: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"],
      answer: 1,
      exp_hi: "वायुमंडल में नाइट्रोजन लगभग 78% होती है।",
      exp_en: "Nitrogen accounts for roughly 78% of the atmosphere."
    },
    {
      id: "P_EVS_27", section: "evs",
      q_hi: "निम्नलिखित में से कौन सा 'ग्रीनहाउस गैस' का उदाहरण है?",
      q_en: "Which of the following is a greenhouse gas?",
      options_hi: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड (CO₂)", "हाइड्रोजन"],
      options_en: ["Oxygen", "Nitrogen", "Carbon dioxide (CO₂)", "Hydrogen"],
      answer: 2,
      exp_hi: "कार्बन डाइऑक्साइड (CO₂) प्रमुख ग्रीनहाउस गैस है जो ग्लोबल वार्मिंग बढ़ाती है।",
      exp_en: "Carbon dioxide (CO₂) is a primary greenhouse gas."
    },
    {
      id: "P_EVS_28", section: "evs",
      q_hi: "विश्व जल दिवस (World Water Day) कब मनाया जाता है?",
      q_en: "When is World Water Day observed?",
      options_hi: ["22 मार्च", "22 अप्रैल", "22 मई", "5 जून"],
      options_en: ["22 March", "22 April", "22 May", "5 June"],
      answer: 0,
      exp_hi: "विश्व जल दिवस प्रतिवर्ष 22 मार्च को मनाया जाता है।",
      exp_en: "World Water Day is observed on 22 March."
    },
    {
      id: "P_EVS_29", section: "evs",
      q_hi: "केंचुआ को 'किसान का मित्र' क्यों कहा जाता है?",
      q_en: "Why is the earthworm called a 'farmer's friend'?",
      options_hi: [
        "क्योंकि वह बीज बोता है",
        "क्योंकि वह मिट्टी को भुरभुरा व उपजाऊ बनाता है",
        "क्योंकि वह बारिश लाता है",
        "क्योंकि वह फसल काटता है"
      ],
      options_en: [
        "It sows seeds",
        "It loosens and enriches soil fertility",
        "It brings rain",
        "It harvests crops"
      ],
      answer: 1,
      exp_hi: "केंचुआ मिट्टी में छेद करके हवा पहुँचाता है और खाद (vermicompost) बनाकर उपजाऊ बनाता है।",
      exp_en: "Earthworms aerate the soil and produce nutrient-rich vermicompost."
    },
    {
      id: "P_EVS_30", section: "evs",
      q_hi: "निम्न में से कौन सा जंतु अंडे देता है (बच्चे नहीं)?",
      q_en: "Which of the following animals lays eggs?",
      options_hi: ["गाय", "बिल्ली", "मुर्गी", "कुत्ता"],
      options_en: ["Cow", "Cat", "Hen", "Dog"],
      answer: 2,
      exp_hi: "मुर्गी एक पक्षी है जो अंडे देती है।",
      exp_en: "A hen is a bird that lays eggs."
    },
    {
      id: "P_EVS_31", section: "evs",
      q_hi: "हमारे सौरमंडल का सबसे बड़ा ग्रह कौन सा है?",
      q_en: "Which is the largest planet in our solar system?",
      options_hi: ["पृथ्वी", "मंगल", "बृहस्पति (Jupiter)", "शनि"],
      options_en: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: 2,
      exp_hi: "बृहस्पति (Jupiter) सौरमंडल का सबसे बड़ा ग्रह है।",
      exp_en: "Jupiter is the largest planet in the solar system."
    },
    {
      id: "P_EVS_32", section: "evs",
      q_hi: "पृथ्वी का एकमात्र प्राकृतिक उपग्रह कौन सा है?",
      q_en: "Which is Earth's only natural satellite?",
      options_hi: ["मंगल", "सूर्य", "चंद्रमा", "शुक्र"],
      options_en: ["Mars", "Sun", "Moon", "Venus"],
      answer: 2,
      exp_hi: "चंद्रमा पृथ्वी का एकमात्र प्राकृतिक उपग्रह है।",
      exp_en: "The Moon is Earth's only natural satellite."
    },
    {
      id: "P_EVS_33", section: "evs",
      q_hi: "सौरमंडल में 'लाल ग्रह' (Red Planet) किसे कहा जाता है?",
      q_en: "Which planet is known as the 'Red Planet'?",
      options_hi: ["बुध", "शुक्र", "मंगल (Mars)", "शनि"],
      options_en: ["Mercury", "Venus", "Mars", "Saturn"],
      answer: 2,
      exp_hi: "आयरन ऑक्साइड के कारण मंगल ग्रह लाल दिखाई देता है।",
      exp_en: "Mars looks red due to iron oxide on its surface."
    },
    {
      id: "P_EVS_34", section: "evs",
      q_hi: "पौधों की पत्तियाँ किस वर्णक (Pigment) के कारण हरी होती हैं?",
      q_en: "Which pigment gives leaves their green color?",
      options_hi: ["हीमोग्लोबिन", "क्लोरोफिल (पर्णहरित)", "मेलानिन", "कैरोटीन"],
      options_en: ["Hemoglobin", "Chlorophyll", "Melanin", "Carotene"],
      answer: 1,
      exp_hi: "क्लोरोफिल (पर्णहरित) के कारण पत्तियाँ हरी होती हैं और प्रकाश संश्लेषण करती हैं।",
      exp_en: "Chlorophyll gives leaves their green color and absorbs sunlight."
    },
    {
      id: "P_EVS_35", section: "evs",
      q_hi: "भारत में 'जिम कॉर्बेट राष्ट्रीय उद्यान' किस राज्य में स्थित है?",
      q_en: "In which state is Jim Corbett National Park located?",
      options_hi: ["उत्तराखंड", "मध्य प्रदेश", "कर्नाटक", "बिहार"],
      options_en: ["Uttarakhand", "Madhya Pradesh", "Karnataka", "Bihar"],
      answer: 0,
      exp_hi: "जिम कॉर्बेट (भारत का सबसे पुराना राष्ट्रीय उद्यान) उत्तराखंड में स्थित है।",
      exp_en: "Jim Corbett National Park is located in Uttarakhand."
    },
    {
      id: "P_EVS_36", section: "evs",
      q_hi: "वायु प्रदूषण को कम करने का सबसे अच्छा उपाय कौन सा है?",
      q_en: "Which is the best measure to reduce air pollution?",
      options_hi: ["पेड़ लगाना (वृक्षारोपण)", "अधिक प्लास्टिक जलाना", "अधिक कोयला जलाना", "पेड़ काटना"],
      options_en: ["Planting more trees", "Burning plastic", "Burning more coal", "Cutting trees"],
      answer: 0,
      exp_hi: "वृक्ष CO₂ सोखते हैं और ऑक्सीजन देते हैं, जिससे वायु शुद्ध रहती है।",
      exp_en: "Trees absorb CO₂ and release oxygen, improving air quality."
    },
    {
      id: "P_EVS_37", section: "evs",
      q_hi: "निम्न में से कौन सा जीवाश्म ईंधन (Fossil Fuel) नहीं है?",
      q_en: "Which of the following is NOT a fossil fuel?",
      options_hi: ["कोयला", "पेट्रोल", "पवन ऊर्जा", "डीज़ल"],
      options_en: ["Coal", "Petrol", "Wind energy", "Diesel"],
      answer: 2,
      exp_hi: "पवन ऊर्जा एक नवीकरणीय और स्वच्छ ऊर्जा स्रोत है, जीवाश्म ईंधन नहीं।",
      exp_en: "Wind energy is a renewable resource, not a fossil fuel."
    },
    {
      id: "P_EVS_38", section: "evs",
      q_hi: "प्रथम सहायता (First Aid) का मुख्य उद्देश्य क्या होता है?",
      q_en: "What is the main aim of First Aid?",
      options_hi: [
        "डॉक्टर आने से पहले तत्काल देखभाल कर जीवन बचाना",
        "केवल दवाई बेचना",
        "मरीज को घर भेजना",
        "ऑपरेशन करना"
      ],
      options_en: [
        "Give immediate care to save life before medical help arrives",
        "Sell medicines only",
        "Send patient home",
        "Perform surgery"
      ],
      answer: 0,
      exp_hi: "दुर्घटना के तुरंत बाद डॉक्टर पहुँचने से पहले दी जाने वाली मदद प्राथमिक उपचार कहलाती है।",
      exp_en: "First aid provides immediate temporary care until professional treatment arrives."
    },
    {
      id: "P_EVS_39", section: "evs",
      q_hi: "मछलियाँ किस अंग की सहायता से पानी में सांस लेती हैं?",
      q_en: "Which organ do fish use to breathe underwater?",
      options_hi: ["फेफड़े", "गलफड़े (Gills)", "त्वचा", "पंख"],
      options_en: ["Lungs", "Gills", "Skin", "Fins"],
      answer: 1,
      exp_hi: "मछलियाँ गलफड़ों (Gills) द्वारा पानी में घुली ऑक्सीजन लेती हैं।",
      exp_en: "Fish breathe dissolved oxygen using gills."
    },
    {
      id: "P_EVS_40", section: "evs",
      q_hi: "दालें हमारे भोजन में किस पोषक तत्व का सबसे अच्छा स्रोत हैं?",
      q_en: "Pulses (dal) are the richest source of which nutrient?",
      options_hi: ["प्रोटीन", "वसा", "विटामिन D", "आयोडीन"],
      options_en: ["Protein", "Fat", "Vitamin D", "Iodine"],
      answer: 0,
      exp_hi: "दालों से भरपूर मात्रा में प्रोटीन मिलता है जो शरीर के निर्माण में सहायक है।",
      exp_en: "Pulses are rich in body-building proteins."
    }
  ];

  if (window.PRIMARY_PAPER && Array.isArray(window.PRIMARY_PAPER.questions)) {
    window.PRIMARY_PAPER.questions.push(...extra);
  }
})();
