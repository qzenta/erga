/* Electrical services and booking choices. Every page, link and form reads
   from here. Add a service only once it is confirmed that Erga offers it. */

export const CALLOUT_FEE = "R450";

export const JOBS = {
  fault: { label: "Something is wrong", hint: "Tripping, dead plugs, flickering lights" },
  emergency: { label: "It is an emergency", hint: "Burning smell, sparks, shocks" },
  certificate: { label: "I need a certificate", hint: "For a sale, a transfer or insurance" },
  work: { label: "I am planning work", hint: "Rewiring, a new board, lights or plugs" },
} as const;

export type JobKey = keyof typeof JOBS;

export const isJob = (value: unknown): value is JobKey =>
  typeof value === "string" && Object.hasOwn(JOBS, value);

export const CERTIFICATE_REASONS = ["Selling or transferring", "Insurance", "New or changed wiring", "Not sure"];
export const PROPERTY_KINDS = ["House", "Flat or complex", "Business", "Other"];
export const ROLES = ["I own it", "I rent it", "I manage it for someone"];
export const TIMINGS = ["As soon as possible", "This week", "Next week", "Any time"];

export const bookHref = (job?: JobKey) => (job ? `/book?type=${job}` : "/book");

/* Named on the electrical page and in the data for search engines. */
export const AREAS = {
  near: [
    "Alberante",
    "Albertsdal",
    "Alrode",
    "Brackendowns",
    "Brackenhurst",
    "Florentia",
    "Mayberry Park",
    "Meyersdal",
    "New Redruth",
    "Raceview",
    "Randhart",
    "South Crest",
    "Verwoerdpark",
  ],
  further: ["Boksburg", "Germiston", "Glenvista", "Kempton Park", "Mondeor", "Mulbarton"],
};

type Service = {
  slug: string;
  name: string;
  summary: string;
  heading: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  job: JobKey;
  cta: string;
  listTitle: string;
  list: { title: string; body: string }[];
  questions: { q: string; a: string }[];
};

const priceQuestion = {
  q: "What does it cost?",
  a: `Each job is priced after the visit, and you see the price before any work starts. The ${CALLOUT_FEE} callout fee applies only if you decline the quote.`,
};

export const SERVICES: Service[] = [
  {
    slug: "fault-finding",
    name: "Fault finding and repairs",
    summary: "Tripping breakers, dead sockets and flickering lights, traced to the cause.",
    heading: "Find the fault, then fix it",
    intro:
      "A breaker that keeps tripping is doing its job. Something behind it is not. The electrician tests the circuit, explains the cause and prices the repair.",
    metaTitle: "Electrical Fault Finding Alberton",
    metaDescription:
      "Tripping breakers, dead plugs or flickering lights in Alberton or elsewhere in Gauteng. Erga finds the cause and quotes the repair before work starts.",
    job: "fault",
    cta: "Book a visit",
    listTitle: "What people call us about",
    list: [
      { title: "Power that trips", body: "The main switch or one breaker keeps going off, at random or with one appliance." },
      { title: "Dead plugs or lights", body: "One socket, one room or half the house has no power." },
      { title: "Flickering or dimming", body: "Lights dip when something else switches on." },
      { title: "Warm plugs or switches", body: "Stop using it and switch that circuit off. Treat a burning smell as an emergency." },
    ],
    questions: [
      {
        q: "What can I check before you come?",
        a: "Note what was switched on when it happened, and whether your neighbours have power. Unplug the last thing you used and try the breaker once. If it trips again, leave it off.",
      },
      {
        q: "Is it the earth leakage unit or a breaker?",
        a: "The earth leakage unit switches off when current escapes to earth, often through a damp or faulty appliance. A breaker switches off when a circuit is overloaded or shorted. Tell us which one went off when you book.",
      },
      {
        q: "Why does it trip when it rains?",
        a: "Water may be getting into an outside plug, light, gate motor or cable joint. Leave the outside circuits off until they have been tested.",
      },
      priceQuestion,
    ],
  },
  {
    slug: "coc",
    name: "Compliance certificates",
    summary: "For property sales, transfers and insurance. We arrange it from inspection to certificate.",
    heading: "Your electrical certificate, arranged",
    intro:
      "A Certificate of Compliance says that a qualified, registered person inspected and tested the fixed wiring and found it in order. We arrange the inspection, price any repairs and see it through to the certificate.",
    metaTitle: "Electrical CoC Alberton and Gauteng",
    metaDescription:
      "Selling a property in Gauteng? Erga arranges the electrical certificate (CoC). A qualified, registered person inspects, tests and issues it.",
    job: "certificate",
    cta: "Request a certificate",
    listTitle: "How it works",
    list: [
      { title: "Inspect", body: "A qualified, registered person inspects and tests the fixed wiring, the board, the plugs and the light points." },
      { title: "Quote", body: "Anything that fails is listed with a price. No repair starts until you accept." },
      { title: "Repair", body: "The items you accept are put right and tested again." },
      { title: "Certify", body: "Once it passes, a qualified, registered person issues the certificate with its test report." },
    ],
    questions: [
      {
        q: "When do I need one?",
        a: "Most owners and landlords must hold a valid certificate for the property. When a property changes owners, the certificate may not be older than two years. New or changed wiring needs a certificate for at least that part.",
      },
      {
        q: "What if the property fails?",
        a: "You get a list of what is wrong and what it costs to fix. By law a certificate cannot be issued until the faults are put right.",
      },
      {
        q: "What should I have ready?",
        a: "Access to every room and to the board, and any older certificate you can find. If there are tenants, tell them when we are coming.",
      },
      priceQuestion,
    ],
  },
  {
    slug: "db-boards-rewiring",
    name: "Distribution boards and rewiring",
    summary: "New boards, upgrades of overloaded ones, and rewiring in full or in part.",
    heading: "Boards and wiring that can carry the load",
    intro:
      "Older homes were wired for fewer appliances. If the board is full, or the wiring is tired, the electrician tells you what must change now and what can wait.",
    metaTitle: "DB Board Upgrades and Rewiring Alberton",
    metaDescription:
      "Distribution board upgrades and rewiring for homes and businesses in Alberton and across Gauteng. An itemised quote before any work starts.",
    job: "work",
    cta: "Plan the work",
    listTitle: "What we do",
    list: [
      { title: "New and upgraded boards", body: "More room for circuits, the right breakers and clear labels." },
      { title: "Rewiring", body: "Homes and business premises, in full or one area at a time." },
      { title: "Surge protection", body: "Fitted at the board to help protect what is plugged in." },
      { title: "Certificate for the work", body: "New or changed wiring needs a certificate. We arrange it, and a qualified, registered person inspects, tests and issues it." },
    ],
    questions: [
      {
        q: "How do I know the board needs work?",
        a: "Breakers that trip often, a warm or buzzing cover, burn marks, open gaps between the breakers, no earth leakage unit, or no room left for another circuit. Do not open the cover yourself.",
      },
      {
        q: "Will the power be off?",
        a: "Yes, for part of the work. We agree on when with you before we start.",
      },
      priceQuestion,
    ],
  },
  {
    slug: "installations",
    name: "Lights, plugs and appliances",
    summary: "New points, light fittings, ceiling fans, and geyser and stove connections.",
    heading: "Lights, plugs and appliances, fitted",
    intro:
      "One new plug or a whole room of lights. Tell us what you want and where, and you get a price for exactly that.",
    metaTitle: "Lights, Plugs and Appliance Connections Alberton",
    metaDescription:
      "Light fittings, plug points, ceiling fans, geyser and stove connections in Alberton and across Gauteng. Quoted by Erga before any work starts.",
    job: "work",
    cta: "Ask for a quote",
    listTitle: "What we fit",
    list: [
      { title: "Lights and switches", body: "Light fittings, recessed lighting, dimmers and new switches." },
      { title: "Plug points", body: "New sockets where you need them, or damaged ones replaced." },
      { title: "Geysers and stoves", body: "The electrical connection for large appliances. A plumber handles the water side." },
      { title: "Ceiling fans", body: "Supplied and fitted, with switches and speed control." },
      { title: "Network points", body: "Cabling for home offices and small businesses." },
    ],
    questions: [
      {
        q: "Does a new plug or light point need a certificate?",
        a: "New or changed fixed wiring does, for at least the part that changed. We arrange it, and a qualified, registered person inspects, tests and issues it.",
      },
      {
        q: "Why does a geyser or stove need its own circuit?",
        a: "Both draw a lot of power. On its own breaker, with a switch to isolate it, the appliance cannot overload the plugs around it and can be worked on safely.",
      },
      {
        q: "Can I buy the fittings myself?",
        a: "Yes. Tell us what you bought when you book, so that we can check it suits the point.",
      },
      priceQuestion,
    ],
  },
  {
    slug: "emergency",
    name: "Emergencies",
    summary: "Burning smells, sparks and shocks. Make it safe first, then tell us.",
    heading: "Make it safe first",
    intro:
      "For a fire or an injury, call 112 from a cellphone now. If you can reach the main board safely, switch off the main switch. Then tell us what happened.",
    metaTitle: "Emergency Electrician Alberton",
    metaDescription:
      "Burning smell, sparks or shocks? What to do first, and how to reach Erga in Alberton for an urgent callout.",
    job: "emergency",
    cta: "Report an emergency",
    listTitle: "What to do now",
    list: [
      { title: "Burning smell or sparks", body: "Switch off at the main board if you can reach it safely. Leave the plug or fitting alone and keep people away." },
      { title: "Someone is getting a shock", body: "Do not touch them. Switch off the power first, then call 112." },
      { title: "Shocks from taps or appliances", body: "Stop using them, switch off the main switch and keep everyone away from them." },
      { title: "Water near the wiring", body: "Do not stand in the water to reach the board. Keep out until the power is off." },
      { title: "Cable down in the street", body: "Stay well away and report it to your municipality. That cable is theirs, not yours or ours." },
    ],
    questions: [
      {
        q: "How soon can you come?",
        a: "Urgent requests are handled first. We are open Monday to Friday, 08:00 to 17:00. Outside those hours, keep the power off and send the request, and we answer as soon as we can.",
      },
      priceQuestion,
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((service) => service.slug === slug);
