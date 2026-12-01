// The words and photo paths for the Our works page.
//
// The page reads CASE_STUDIES and BEFORE_AFTER (lower in this file, with their own notes). WORKS and WORK_CATEGORIES
// belong to an older gallery (components/WorksGallery.tsx) that no page uses any more, so the steps below do not change
// what the page shows.
//
// To add a project to that older gallery:
//   1. Put its photos in source-images/works/ (for example kovai-flat-1.jpg, kovai-flat-2.jpg) and run `npm run images`.
//   2. Add an entry to WORKS below. The first photo is the cover. A photo's `src` is images/works/ plus the file name
//      without the extension.
//   3. Use one of the WORK_CATEGORIES for `category`, or add a new one to the list.
//   4. `challenge`, `approach` and `result` are optional. Together they tell the project as a case study: the owner's
//      situation, what was done, and how it ended. Leave them out for a project that only needs photos and a few words.
//
// The entries marked `sample: true` are placeholders that show the layout. They use stock photos (the sample-* files in
// source-images/works/) and carry a "Sample" tag. To replace one with a real project, delete the entry, delete its
// sample-* photos from source-images/works/ and public/images/works/, and add the real project as in the steps above.
//
// Example (remove the // marks and change the details):
//   {
//     id: "kovai-flat-renovation",
//     title: "Flat renovation in Coimbatore",
//     category: "Renovation and repair",
//     location: "Coimbatore",
//     year: "2025",
//     summary: "A short description of what was done and for whom. It is shown on the card.",
//     challenge: "What the owner needed, and what the problem was.",
//     approach: "What we did, step by step.",
//     result: "How it ended.",
//     photos: [
//       { src: "images/works/kovai-flat-1", alt: "The living room after renovation" },
//       { src: "images/works/kovai-flat-2", alt: "The kitchen after renovation" },
//     ],
//   },

export interface WorkPhoto {
  src: string;
  alt: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  location: string;
  year?: string;
  // The short text on the card
  summary: string;
  // The case study, told in three parts (all optional)
  challenge?: string;
  approach?: string;
  result?: string;
  // True for a placeholder that is not a real project: it shows a "Sample" tag
  sample?: boolean;
  photos: WorkPhoto[];
}

export const WORK_CATEGORIES = ["New construction", "Renovation and repair", "Property management", "Other services"];

export const WORKS: WorkItem[] = [
  {
    id: "sample-new-house",
    sample: true,
    title: "Building a new house from plan to handover",
    category: "New construction",
    location: "Madurai",
    summary: "A new house for an owner abroad, with the cost agreed first and every stage approved from photos.",
    challenge:
      "The owner wanted to build on a plot in Tamil Nadu but could not be on site. They needed a clear plan, a cost they could rely on and the approvals handled properly.",
    approach:
      "We prepared the plan and a costed estimate, took care of the statutory approvals and managed the builders on site. Before each stage began, the owner saw photos and short videos of the one before and gave the go-ahead.",
    result:
      "The owner approved every stage from abroad without travelling, and the house was handed over with its approvals and documents in order.",
    photos: [
      { src: "images/works/sample-new-house-1", alt: "Workers on a building site with steel reinforcement (sample photo)" },
      { src: "images/works/sample-new-house-2", alt: "A finished modern house with a pool (sample photo)" },
      { src: "images/works/sample-new-house-3", alt: "A house and its pool lit up at dusk (sample photo)" },
    ],
  },
  {
    id: "sample-house-renovation",
    sample: true,
    title: "Renovating an old house before it was let",
    category: "Renovation and repair",
    location: "Chennai",
    summary: "An ageing house repaired and repainted so that it could be rented, with every job listed and checked.",
    challenge:
      "The house was more than twenty years old, with damp walls, worn plumbing and tired wiring. The owner wanted to let it but did not know what it needed.",
    approach:
      "We inspected the house and listed every repair with its cost. The work then followed a sensible order: waterproofing, plumbing, electrical work and finally painting. Each job was photographed before and after.",
    result:
      "The house was ready to let, and the owner had a complete record of what was done, with before and after photos for every job.",
    photos: [
      { src: "images/works/sample-renovation-1", alt: "A carpenter cutting timber in a workshop (sample photo)" },
      { src: "images/works/sample-renovation-2", alt: "A clean, finished interior with a long hallway (sample photo)" },
    ],
  },
  {
    id: "sample-home-care",
    sample: true,
    title: "Looking after a family home while the owners live abroad",
    category: "Property management",
    location: "Coimbatore",
    summary: "A house that stood empty for most of the year, kept in good order with regular visits and photo updates.",
    challenge:
      "The owners had moved abroad and their house was empty for most of the year. They worried about leaks, damp and pests, and about whether anyone was really checking on it.",
    approach:
      "We started with a full inspection and a written list of what needed attention. After that we visited on a fixed schedule, fixed small problems early, and sent photos and videos to the owners on WhatsApp after every visit.",
    result:
      "Small repairs were done before they grew into large ones, the house stayed clean and ready to use, and the owners could follow everything from abroad without asking a relative to go and look.",
    photos: [
      { src: "images/works/sample-home-care-1", alt: "A small model house with a key on a table (sample photo)" },
      { src: "images/works/sample-home-care-2", alt: "The outside of a white house with a garden and a pool (sample photo)" },
    ],
  },
];

// The Our works page: two case studies, each with the photo of the project and a description of how it was done, and a few
// before and after works. `photo`, `before` and `after` are paths like images/works/kovai-flat-1 (put the picture in
// source-images/works/ and run `npm run images`); until one is given the page shows a "photo coming soon" panel.
// Entries marked `sample: true` carry placeholder text and a "Sample" tag: replace the words and delete the flag.
export interface CaseStudy {
  id: string;
  title: string;
  kind: string;
  location?: string;
  summary: string;
  // How the work was done, one step per line
  steps: string[];
  photo?: string;
  photoAlt?: string;
  sample?: boolean;
}

export interface BeforeAfterWork {
  id: string;
  title: string;
  text: string;
  before?: string;
  after?: string;
  sample?: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-valasaravakkam-house",
    title: "A 20-year-old house earning ₹42,000 a month",
    kind: "Property management",
    location: "Valasaravakkam, Chennai",
    summary:
      "We don't just maintain your property: we genuinely try to raise its value in the market, at less cost. The owner of this 20-year-old residential house wanted rental income for two years, after which the house would be demolished and rebuilt.",
    steps: [
      "Ground floor (no drainage and no water connection): only minimal repairs, then let to a TV-serial production office at ₹20,000 a month.",
      "First floor: some repairs, then let to a family at ₹22,000 a month.",
      "Together the two floors give the owner ₹42,000 a month until the house is rebuilt.",
    ],
    photo: "images/works/valasaravakkam-house",
    photoAlt: "The two-storey house in Valasaravakkam",
  },
  // Removed for now, to be added back later:
  // {
  //   id: "case-renovation",
  //   title: "Renovating an old house before it was let",
  //   kind: "Renovation and repair",
  //   summary: "An ageing house repaired and repainted so that it could be rented, with every job listed and checked.",
  //   steps: [
  //     "We inspected the house and listed every repair with its cost.",
  //     "The work followed a sensible order: waterproofing, plumbing, electrical work and finally painting.",
  //     "Each job was photographed before and after.",
  //     "The owner received a complete record of what was done.",
  //   ],
  //   sample: true,
  // },
];

export const BEFORE_AFTER: BeforeAfterWork[] = [
  {
    id: "ba-rent-hike",
    title: "NRI property before and after renovation",
    text: "25% hike in rent achieved.",
    before: "images/works/ba-rent-before",
    after: "images/works/ba-rent-after",
  },
  {
    id: "ba-porch-floor",
    title: "Porch flooring replaced",
    text: "The old broken tiles were taken out and a new floor was laid.",
    before: "images/works/ba-floor-before",
    after: "images/works/ba-floor-after",
  },
  {
    id: "ba-room-floor",
    title: "Room flooring and re-tiling",
    text: "The old floor was broken up and levelled, then a new tiled floor was laid.",
    before: "images/works/ba-room-floor-before",
    after: "images/works/ba-room-floor-after",
  },
  {
    id: "ba-electrical",
    title: "Electrical meter board rewiring",
    text: "A tangled, unsafe meter board was rewired with new breakers and neat, labelled wiring.",
    before: "images/works/ba-electrical-before",
    after: "images/works/ba-electrical-after",
  },
];
