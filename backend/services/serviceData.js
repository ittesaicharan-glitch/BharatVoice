
export const services = [
  {
    id: "ration",
    name: "Ration Card Services",
    icon: "📄",
    description: "New ration cards, family member changes, eligibility and application guidance.",
    topics: ["New ration card", "Add family member", "Application status", "Required documents"],
    website: "https://epds.telangana.gov.in/"
  },
  {
    id: "aadhaar",
    name: "Aadhaar Services",
    icon: "🪪",
    description: "Information about Aadhaar enrolment, updates and service centres.",
    topics: ["Aadhaar enrolment", "Update details", "Find centres"],
    website: "https://uidai.gov.in/"
  },
  {
    id: "voter",
    name: "Voter ID Services",
    icon: "🗳️",
    description: "Voter registration, corrections and electoral roll information.",
    topics: ["New registration", "Correction", "Electoral roll"],
    website: "https://voters.eci.gov.in/"
  },
  {
    id: "certificates",
    name: "Certificates",
    icon: "📜",
    description: "Guidance for income, caste, residence, birth and death certificates.",
    topics: ["Income certificate", "Caste certificate", "Residence certificate"],
    website: "https://ts.meeseva.telangana.gov.in/"
  },
  {
    id: "pension",
    name: "Pension Services",
    icon: "👵",
    description: "Information about social security pensions and eligibility.",
    topics: ["Old-age pension", "Disability pension", "Widow pension"],
    website: "https://www.telangana.gov.in/"
  },
  {
    id: "water",
    name: "Water Supply",
    icon: "💧",
    description: "Water connections, supply issues and leakage complaint guidance.",
    topics: ["New connection", "Water leakage", "Supply problem"],
    website: "https://www.telangana.gov.in/"
  },
  {
    id: "electricity",
    name: "Electricity Services",
    icon: "💡",
    description: "Electricity connection, billing and power supply complaint guidance.",
    topics: ["New connection", "Power outage", "Billing problem"],
    website: "https://tgsouthernpower.org/"
  },
  {
    id: "roads",
    name: "Roads & Streetlights",
    icon: "🛣️",
    description: "Report road damage, potholes and streetlight problems through the demo complaint system.",
    topics: ["Potholes", "Damaged roads", "Streetlights"],
    website: "https://www.telangana.gov.in/"
  },
  {
    id: "sanitation",
    name: "Sanitation Services",
    icon: "🧹",
    description: "Garbage collection, drainage and cleanliness complaint guidance.",
    topics: ["Garbage collection", "Drainage", "Public cleanliness"],
    website: "https://www.telangana.gov.in/"
  },
  {
    id: "transport",
    name: "Public Transport",
    icon: "🚌",
    description: "Public transport, bus pass and transport service information.",
    topics: ["Bus pass", "Bus services", "Transport complaints"],
    website: "https://www.tgsrtc.telangana.gov.in/"
  }
];

export function getServices() {
  return services;
}

export function getServiceById(id) {
  return services.find(service => service.id === id);
}
