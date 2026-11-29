
import { services } from "./serviceData.js";

const translations = {
  en: {
    welcome: "Hello! I am BharatVoice AI. I can help you understand public and civic services. What would you like to know?",
    notFound: "I can help with ration cards, Aadhaar, voter ID, certificates, pensions, water, electricity, roads, sanitation and transport. Please ask about one of these services.",
    documents: "Documents depend on the service and your eligibility. Please check the official portal or contact the relevant government office before applying.",
    complaint: "You can create a demo civic complaint using the Complaints page. This prototype does not submit complaints to government departments.",
    answer: "Here is the service information. Open the official website for current rules, eligibility and application details."
  },
  te: {
    welcome: "నమస్కారం! నేను భారత్‌వాయిస్ AI. ప్రభుత్వ మరియు పౌర సేవల గురించి మీకు సహాయం చేస్తాను. మీకు ఏమి తెలుసుకోవాలి?",
    notFound: "రేషన్ కార్డు, ఆధార్, ఓటర్ ID, సర్టిఫికెట్లు, పెన్షన్, నీరు, విద్యుత్, రోడ్లు, పారిశుధ్యం మరియు రవాణా గురించి అడగండి.",
    documents: "అవసరమైన పత్రాలు సేవ మరియు అర్హతపై ఆధారపడి ఉంటాయి. దరఖాస్తు చేసే ముందు అధికారిక వెబ్‌సైట్‌ను పరిశీలించండి.",
    complaint: "ఫిర్యాదుల పేజీలో డెమో పౌర ఫిర్యాదును నమోదు చేయవచ్చు. ఇది ప్రభుత్వ శాఖకు నిజమైన ఫిర్యాదును పంపదు.",
    answer: "సేవ వివరాలు ఇక్కడ ఉన్నాయి. తాజా సమాచారం కోసం అధికారిక వెబ్‌సైట్‌ను చూడండి."
  },
  hi: {
    welcome: "नमस्ते! मैं भारतवॉइस AI हूँ। मैं सरकारी और नागरिक सेवाओं की जानकारी देने में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?",
    notFound: "राशन कार्ड, आधार, वोटर ID, प्रमाणपत्र, पेंशन, पानी, बिजली, सड़क, स्वच्छता और परिवहन के बारे में पूछें।",
    documents: "आवश्यक दस्तावेज़ सेवा और पात्रता पर निर्भर करते हैं। आवेदन से पहले आधिकारिक वेबसाइट देखें।",
    complaint: "आप शिकायत पेज पर डेमो शिकायत दर्ज कर सकते हैं। यह सरकारी विभाग को वास्तविक शिकायत नहीं भेजता है।",
    answer: "सेवा की जानकारी यहाँ है। नवीनतम जानकारी के लिए आधिकारिक वेबसाइट देखें।"
  }
};

const keywords = {
  ration: ["ration", "రేషన్", "రేష‌న్", "राशन"],
  aadhaar: ["aadhaar", "aadhar", "ఆధార్", "आधार"],
  voter: ["voter", "vote", "ఓటర్", "ఓటు", "वोटर", "मतदाता"],
  certificates: ["certificate", "caste", "income", "birth certificate", "కుల", "ఆదాయ", "प्रमाणपत्र", "जाति"],
  pension: ["pension", "పెన్షన్", "పింఛన్", "पेंशन"],
  water: ["water", "నీరు", "నీటి", "पानी", "जल"],
  electricity: ["electricity", "power", "current", "విద్యుత్", "కరెంట్", "बिजली"],
  roads: ["road", "pothole", "streetlight", "రోడ్డు", "గుంత", "వీధి దీపం", "सड़क"],
  sanitation: ["garbage", "drainage", "cleanliness", "చెత్త", "డ్రైనేజ్", "कचरा", "नाली"],
  transport: ["bus", "transport", "బస్సు", "రవాణా", "बस", "परिवहन"]
};

export function processMessage(sessionId, message, language = "en") {
  const lang = translations[language] ? language : "en";
  const text = message.toLowerCase();

  if (/^(hi|hello|hey|నమస్కారం|హలో|नमस्ते)/i.test(text)) {
    return {
      reply: translations[lang].welcome,
      quickReplies: ["Ration card", "Aadhaar services", "Report a road problem"],
      officialLinks: []
    };
  }

  if (
    text.includes("complaint") ||
    text.includes("problem") ||
    text.includes("ఫిర్యాదు") ||
    text.includes("शिकायत")
  ) {
    return {
      reply: translations[lang].complaint,
      quickReplies: ["Road damage", "Water leakage", "Garbage collection"],
      officialLinks: []
    };
  }

  const matchedService = services.find(service => {
    return (keywords[service.id] || []).some(word => text.includes(word));
  });

  if (!matchedService) {
    return {
      reply: translations[lang].notFound,
      quickReplies: ["Ration card", "Aadhaar", "Pension", "Water supply"],
      officialLinks: []
    };
  }

  const isDocumentQuestion =
    text.includes("document") ||
    text.includes("documents") ||
    text.includes("పత్రాలు") ||
    text.includes("दस्तावेज");

  const intro = isDocumentQuestion
    ? translations[lang].documents
    : translations[lang].answer;

  return {
    reply: `${intro}\n\n${matchedService.icon} ${matchedService.name}\n${matchedService.description}\n\nTopics: ${matchedService.topics.join(", ")}`,
    quickReplies: matchedService.topics.slice(0, 3),
    officialLinks: [
      {
        title: "Official website",
        url: matchedService.website
      }
    ]
  };
}

export function resetSession(sessionId) {
  // No persistent conversation data is stored in this prototype.
  return true;
}
