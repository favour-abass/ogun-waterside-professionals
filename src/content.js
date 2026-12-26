// All website text lives here. Edit this file to update the site.
// Items marked DRAFT are suggestions for the authors to confirm or replace.

export const nav = [
  ["Vision", "#vision"],
  ["Agenda", "#agenda"],
  ["Economy", "#economy"],
  ["The Book", "#book"],
  ["Authors", "#about"],
  ["FAQ", "#faq"],
];

// The book PDF lives in src/assets. The file name here must match exactly.
import bookFile from "./assets/Ogun Waterside Our Dream Layout - 194 pgs.pdf";
export const bookPdf = bookFile;

// Add an email address to show a "Get in touch" button
export const contactEmail = "";

// Vision and mission are quoted from the book (section 1.3)
export const vision =
  "To transform Ogun Waterside into a connected, productive, prosperous, inclusive and environmentally sustainable part of Ogun State.";

export const mission =
  "To mobilize public, private, community and development resources to provide critical infrastructure, strengthen human capital, unlock local productive resources, attract investment, create employment and establish Ogun Waterside as an integrated and sustainable development frontier within Ogun State.";

export const dimensions = [
  [
    "Connected",
    "Roads, bridges, water transport, electricity, digital links and access to regional markets.",
  ],
  [
    "Productive",
    "An economy built on productive activities that make efficient use of local resources.",
  ],
  [
    "Prosperous",
    "Better household incomes, jobs, enterprise growth, investment and quality of life.",
  ],
  [
    "Inclusive",
    "Opportunity for every community, including young people, women, farmers, fishermen and artisans.",
  ],
  [
    "Environmentally Sustainable",
    "Protecting the waterways, wetlands, forests and coast that livelihoods depend on.",
  ],
];

export const pillars = [
  {
    key: "blue",
    title: "Blue Economy",
    text: "The rivers, lagoons, creeks and coastal waters of Ogun Waterside.",
    topics: [
      "Fisheries and aquaculture",
      "Water transport",
      "Marine resources",
      "Waterfront tourism",
    ],
  },
  {
    key: "green",
    title: "Green Economy",
    text: "Farmland and forests, developed with care for the environment.",
    topics: [
      "Agriculture",
      "Agro-processing",
      "Forestry and mangroves",
      "Wetland protection",
    ],
  },
  {
    key: "people",
    title: "Livelihoods Economy",
    text: "Turning local resources into jobs, incomes and a better quality of life.",
    topics: [
      "Employment",
      "Producer cooperatives",
      "Women and youths",
      "Human capital",
    ],
  },
];

// The mission's five approaches (section 1.3.2)
export const steps = [
  [
    "Connect",
    "Connect communities and economic activities through infrastructure.",
  ],
  [
    "Produce",
    "Strengthen agriculture, fisheries and other productive sectors.",
  ],
  ["Process", "Process local resources to add value and create employment."],
  ["Invest", "Invest through public, private and partnership-based financing."],
  [
    "Protect",
    "Protect the environmental resources that underpin long-term development.",
  ],
];

// From the book's table of contents: [title, summary, first page]
export const chapters = [
  [
    "Introduction",
    "Background, the development imperative, vision, mission and strategic objectives.",
    1,
  ],
  [
    "Ogun Waterside Profile",
    "Location, people, settlements, the local economy and governance.",
    9,
  ],
  [
    "Development Prospects and Challenges",
    "Location, agriculture, fisheries, forestry, the blue economy and what holds development back.",
    27,
  ],
  [
    "Infrastructure and Services",
    "Roads, power, water, health, education, markets, connectivity, security and recreation.",
    43,
  ],
  [
    "Natural Resource Base for Development",
    "Land, fisheries, waterways, forests, coast, oil, gas and other minerals.",
    105,
  ],
  [
    "Investment Opportunities",
    "Agriculture, agro-processing, the blue economy, oil and gas, real estate and priority anchor projects.",
    127,
  ],
];

// As listed on the book cover: [name, credentials]
export const authors = [
  ["Hakeem Adebola Adekola", "Ph.D"],
  ["Omotayo Awomosu", "FNITP, RTP"],
  ["Dayo Alilu-rahman Oyenuga", "FCA"],
  ["Kabiru Abass", "Ph.D"],
  ["Simeon Olu Okeowo", "FNIM, FCILT, FFA"],
  ["Eng. Azeez Ganiyu", ""],
  ["Ganiyu Adekunle Salami", "FNITP, RTP"],
  ["Talabi Olamide Rufus", "MNITP, RTP"],
];

export const faqs = [
  [
    'What is "Ogun Waterside: Our Dream, Our Future"?',
    "It is an agenda for development by the Ogun Waterside Concerned Professionals, charting a new course for the area.",
  ],
  [
    "What is the book about?",
    "Opening up the blue, green and livelihoods economy of Ogun Waterside for growth and development.",
  ],
  [
    "Who is behind it?",
    "The Ogun Waterside Concerned Professionals. Their names are listed in the Authors section.",
  ],
  [
    "Where is Ogun Waterside?",
    "It is a Local Government Area in Ogun State, Nigeria, with its headquarters at Abigi and a coastline on the Atlantic.",
  ],
  [
    "How can I read the book?",
    'Use "Read online" or "Download PDF" in the book section of this website.',
  ],
];
