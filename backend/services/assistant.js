
/* =====================================
   BHARATVOICE AI
   RATION CARD ASSISTANT ENGINE
===================================== */


// Temporary conversation storage

const sessions = new Map();


// =====================================
// LANGUAGE CONTENT
// =====================================

const translations = {

    en: {

        welcome:
            "Namaste! Welcome to BharatVoice AI. I can guide you with ration card services. Which state are you from?",

        state:
            "Please tell me your state. For example, Telangana or Andhra Pradesh.",

        purpose:
            "What ration card service do you need?",

        options:
            "You can ask about a new ration card, adding a family member, application status information or required documents.",

        newCard:
            "For a new Food Security Card in Telangana, the service is listed through the Civil Supplies department and MeeSeva. Please confirm current availability and eligibility with an official MeeSeva centre. Would you like to know about required documents?",

        members:
            "For adding a family member to a Telangana ration card, check the Member Addition service through MeeSeva. Confirm the latest requirements and supporting documents with the official centre.",

        status:
            "To check application information, keep your application reference number ready and contact the official MeeSeva centre or Civil Supplies department. Do not share your reference number or personal details in this demo.",

        documents:
            "Required documents depend on the application type and current government rules. Please obtain the latest checklist from an official MeeSeva centre. Never share Aadhaar, bank details or OTPs here.",

        otherState:
            "This prototype currently has service references for Telangana only. Please contact your own state's official Civil Supplies department for accurate application instructions.",

        fallback:
            "I can help with a new ration card, adding a family member, application information or required documents. Which would you like to know about?",

        done:
            "Thank you for using BharatVoice AI. Is there anything else I can help you with?",

        error:
            "Sorry, I could not understand your question. Please ask about a ration card, family member addition, application information or documents."

    },


    te: {

        welcome:
            "నమస్కారం! భారత్ వాయిస్ AI కి స్వాగతం. రేషన్ కార్డు సేవల గురించి మీకు సహాయం చేస్తాను. మీరు ఏ రాష్ట్రానికి చెందినవారు?",

        state:
            "దయచేసి మీ రాష్ట్రం పేరు చెప్పండి. ఉదాహరణకు తెలంగాణ లేదా ఆంధ్రప్రదేశ్.",

        purpose:
            "మీకు ఏ రేషన్ కార్డు సేవ కావాలి?",

        options:
            "కొత్త రేషన్ కార్డు, కుటుంబ సభ్యుల చేరిక, దరఖాస్తు సమాచారం లేదా అవసరమైన పత్రాల గురించి అడగవచ్చు.",

        newCard:
            "తెలంగాణలో కొత్త ఫుడ్ సెక్యూరిటీ కార్డు సేవ సివిల్ సప్లైస్ శాఖ మరియు మీ సేవ ద్వారా జాబితాలో ఉంది. ప్రస్తుత లభ్యత మరియు అర్హతను అధికారిక మీ సేవ కేంద్రంలో నిర్ధారించుకోండి. అవసరమైన పత్రాల గురించి తెలుసుకోవాలా?",

        members:
            "తెలంగాణ రేషన్ కార్డులో కుటుంబ సభ్యులను చేర్చడానికి మీ సేవలో Member Addition సేవను పరిశీలించండి. తాజా విధానం మరియు అవసరమైన పత్రాలను అధికారిక కేంద్రంలో నిర్ధారించుకోండి.",

        status:
            "దరఖాస్తు సమాచారం కోసం మీ అప్లికేషన్ రిఫరెన్స్ నంబర్ సిద్ధంగా ఉంచుకుని అధికారిక మీ సేవ కేంద్రం లేదా పౌర సరఫరాల శాఖను సంప్రదించండి. ఈ డెమోలో వ్యక్తిగత వివరాలు పంచుకోవద్దు.",

        documents:
            "అవసరమైన పత్రాలు దరఖాస్తు రకం మరియు ప్రభుత్వ నిబంధనలపై ఆధారపడి ఉంటాయి. తాజా పత్రాల జాబితా కోసం అధికారిక మీ సేవ కేంద్రాన్ని సంప్రదించండి. ఆధార్, బ్యాంకు వివరాలు లేదా OTPలను ఇక్కడ పంచుకోవద్దు.",

        otherState:
            "ప్రస్తుతం ఈ ప్రోటోటైప్‌లో తెలంగాణ సేవల వివరాలు మాత్రమే ఉన్నాయి. మీ రాష్ట్ర పౌర సరఫరాల శాఖను సంప్రదించండి.",

        fallback:
            "కొత్త రేషన్ కార్డు, కుటుంబ సభ్యుల చేరిక, దరఖాస్తు సమాచారం లేదా అవసరమైన పత్రాల గురించి నేను సహాయం చేయగలను. మీకు ఏది కావాలి?",

        done:
            "భారత్ వాయిస్ AI ఉపయోగించినందుకు ధన్యవాదాలు. ఇంకా ఏదైనా సహాయం కావాలా?",

        error:
            "క్షమించండి, మీ ప్రశ్న అర్థం కాలేదు. రేషన్ కార్డు, కుటుంబ సభ్యుల చేరిక లేదా పత్రాల గురించి అడగండి."

    },


    hi: {

        welcome:
            "नमस्ते! भारतवॉइस AI में आपका स्वागत है। मैं राशन कार्ड सेवाओं के बारे में आपकी मदद कर सकता हूँ। आप किस राज्य से हैं?",

        state:
            "कृपया अपने राज्य का नाम बताएं। उदाहरण के लिए तेलंगाना या आंध्र प्रदेश।",

        purpose:
            "आपको राशन कार्ड की कौन सी सेवा चाहिए?",

        options:
            "आप नया राशन कार्ड, परिवार के सदस्य को जोड़ने, आवेदन की जानकारी या जरूरी दस्तावेजों के बारे में पूछ सकते हैं।",

        newCard:
            "तेलंगाना में नया फूड सिक्योरिटी कार्ड सेवा सिविल सप्लाई विभाग और मीसेवा के माध्यम से सूचीबद्ध है। वर्तमान उपलब्धता और पात्रता आधिकारिक मीसेवा केंद्र से जांचें। क्या आप दस्तावेजों के बारे में जानना चाहते हैं?",

        members:
            "तेलंगाना राशन कार्ड में परिवार के सदस्य को जोड़ने के लिए मीसेवा की Member Addition सेवा देखें। वर्तमान प्रक्रिया और दस्तावेज आधिकारिक केंद्र से जांचें।",

        status:
            "आवेदन की जानकारी के लिए अपना आवेदन संदर्भ नंबर तैयार रखें और आधिकारिक मीसेवा केंद्र या सिविल सप्लाई विभाग से संपर्क करें। इस डेमो में निजी जानकारी साझा न करें।",

        documents:
            "जरूरी दस्तावेज आवेदन के प्रकार और वर्तमान सरकारी नियमों पर निर्भर करते हैं। नवीनतम सूची के लिए आधिकारिक मीसेवा केंद्र से संपर्क करें। यहां आधार, बैंक विवरण या OTP साझा न करें।",

        otherState:
            "इस प्रोटोटाइप में अभी केवल तेलंगाना की सेवाओं की जानकारी है। कृपया अपने राज्य के आधिकारिक नागरिक आपूर्ति विभाग से संपर्क करें।",

        fallback:
            "मैं नए राशन कार्ड, परिवार के सदस्य को जोड़ने, आवेदन की जानकारी और दस्तावेजों के बारे में मदद कर सकता हूँ।",

        done:
            "भारतवॉइस AI इस्तेमाल करने के लिए धन्यवाद। क्या आपको और मदद चाहिए?",

        error:
            "माफ कीजिए, मैं आपका सवाल नहीं समझ पाया। कृपया राशन कार्ड या जरूरी दस्तावेजों के बारे में पूछें।"

    }

};


// =====================================
// TEXT HELPER
// =====================================

function normalize(text) {

    return text
        .toLowerCase()
        .trim();

}


function includesAny(text, words) {

    return words.some(word =>
        text.includes(word)
    );

}


// =====================================
// DETECT STATE
// =====================================

function detectState(text) {

    const value = normalize(text);


    if (includesAny(value, [

        "telangana",
        "తెలంగాణ",
        "तेलंगाना"

    ])) {

        return "Telangana";

    }


    if (includesAny(value, [

        "andhra pradesh",
        "ఆంధ్రప్రదేశ్",
        "ఆంధ్ర ప్రదేశ్",
        "आंध्र प्रदेश"

    ])) {

        return "Andhra Pradesh";

    }


    if (includesAny(value, [

        "karnataka",
        "కర్ణాటక",
        "कर्नाटक"

    ])) {

        return "Karnataka";

    }


    if (includesAny(value, [

        "maharashtra",
        "మహారాష్ట్ర",
        "महाराष्ट्र"

    ])) {

        return "Maharashtra";

    }


    if (includesAny(value, [

        "tamil nadu",
        "తమిళనాడు",
        "तमिलनाडु"

    ])) {

        return "Tamil Nadu";

    }


    return null;

}


// =====================================
// DETECT SERVICE
// =====================================

function detectPurpose(text) {

    const value = normalize(text);


    if (includesAny(value, [

        "new card",
        "new ration",
        "apply",
        "application for new",
        "కొత్త కార్డు",
        "కొత్త రేషన్",
        "కొత్త కార్డు కావాలి",
        "దరఖాస్తు",
        "नया कार्ड",
        "नया राशन",
        "आवेदन"

    ])) {

        return "newCard";

    }


    if (includesAny(value, [

        "member",
        "add family",
        "add name",
        "family member",
        "సభ్యుల",
        "కుటుంబ సభ్యులు",
        "పేరు చేర్చ",
        "సభ్యుడిని చేర్చ",
        "सदस्य",
        "नाम जोड़",
        "परिवार"

    ])) {

        return "members";

    }


    if (includesAny(value, [

        "status",
        "application number",
        "track",
        "స్టేటస్",
        "దరఖాస్తు స్థితి",
        "అప్లికేషన్ స్థితి",
        "स्थिति",
        "आवेदन की स्थिति"

    ])) {

        return "status";

    }


    if (includesAny(value, [

        "document",
        "proof",
        "papers",
        "పత్రాలు",
        "డాక్యుమెంట్స్",
        "ఏ పత్రాలు",
        "दस्तावेज",
        "कागजात"

    ])) {

        return "documents";

    }


    return null;

}


// =====================================
// OFFICIAL LINKS
// =====================================

function getOfficialLinks(state) {

    if (state !== "Telangana") {

        return [];

    }

    return [

        {

            title: "Telangana MeeSeva Services",

            url:
            "https://www.telangana.gov.in/services/meeseva-services/"

        },

        {

            title: "Telangana EPDS Portal",

            url:
            "https://epds.telangana.gov.in/"

        }

    ];

}


// =====================================
// QUICK REPLIES
// =====================================

function getQuickReplies(language) {

    const replies = {

        en: [

            "New ration card",
            "Add family member",
            "Application status",
            "Required documents"

        ],

        te: [

            "కొత్త రేషన్ కార్డు",
            "కుటుంబ సభ్యుల చేరిక",
            "దరఖాస్తు స్థితి",
            "అవసరమైన పత్రాలు"

        ],

        hi: [

            "नया राशन कार्ड",
            "परिवार का सदस्य जोड़ें",
            "आवेदन की स्थिति",
            "जरूरी दस्तावेज"

        ]

    };

    return replies[language] || replies.en;

}


// =====================================
// MAIN CONVERSATION ENGINE
// =====================================

export function processMessage(
    sessionId,
    message,
    language
) {

    const t = translations[language] || translations.en;

    const text = normalize(message);


    // Get or create session

    let session = sessions.get(sessionId);

    if (!session) {

        session = {

            step: "start",

            state: null,

            purpose: null

        };

    }


    // Start a fresh ration card request

    if (includesAny(text, [

        "ration",
        "రేషన్",
        "రేషన్ కార్డు",
        "राशन",
        "राशन कार्ड",
        "food security",
        "food card"

    ])) {

        session.step = "state";

        session.state = null;

        session.purpose = null;

        sessions.set(sessionId, session);

        return {

            reply: t.welcome,

            step: "state",

            quickReplies: [

                "Telangana",
                "Andhra Pradesh"

            ]

        };

    }


    // Detect service request

    const purpose = detectPurpose(text);


    // If user asks for service without selecting state

    if (purpose && !session.state) {

        session.step = "state";

        sessions.set(sessionId, session);

        return {

            reply: t.state,

            step: "state",

            quickReplies: [

                "Telangana",
                "Andhra Pradesh"

            ]

        };

    }


    // STATE SELECTION

    if (session.step === "state") {

        const state = detectState(text);


        if (!state) {

            return {

                reply: t.state,

                step: "state",

                quickReplies: [

                    "Telangana",
                    "Andhra Pradesh"

                ]

            };

        }


        session.state = state;

        session.step = "purpose";

        sessions.set(sessionId, session);


        return {

            reply: t.purpose + " " + t.options,

            step: "purpose",

            state: state,

            quickReplies: getQuickReplies(language)

        };

    }


    // SERVICE SELECTION

    if (purpose) {

        session.purpose = purpose;

        session.step = "followup";

        sessions.set(sessionId, session);


        let reply = t[purpose];


        // State-specific information

        if (session.state !== "Telangana") {

            reply = t.otherState;

        }


        return {

            reply: reply,

            step: "followup",

            state: session.state,

            purpose: purpose,

            officialLinks: getOfficialLinks(session.state),

            quickReplies: getQuickReplies(language)

        };

    }


    // FOLLOW-UP ANSWERS

    if (session.step === "followup") {


        if (includesAny(text, [

            "yes",
            "more",
            "అవును",
            "మరింత",
            "हाँ",
            "और"

        ])) {

            session.step = "purpose";

            sessions.set(sessionId, session);


            return {

                reply: t.options,

                step: "purpose",

                quickReplies: getQuickReplies(language)

            };

        }


        if (includesAny(text, [

            "no",
            "లేదు",
            "నో",
            "नहीं",
            "thank",
            "ధన్యవాద",
            "धन्यवाद"

        ])) {

            session.step = "start";

            session.state = null;

            session.purpose = null;

            sessions.set(sessionId, session);


            return {

                reply: t.done,

                step: "start"

            };

        }

    }


    sessions.set(sessionId, session);


    // FALLBACK

    return {

        reply: session.step === "state"
            ? t.state
            : session.step === "purpose"
            ? t.options
            : t.error,

        step: session.step,

        quickReplies: session.step === "state"
            ? ["Telangana", "Andhra Pradesh"]
            : session.step === "purpose"
            ? getQuickReplies(language)
            : []

    };

}


// =====================================
// RESET SESSION
// =====================================

export function resetSession(sessionId) {

    sessions.delete(sessionId);

}
