/*
 * Aangan Realty — sample content.
 * Everything in this file is fictional and safe to replace with real listings.
 * Loaded as a plain script in the browser and required by scripts/generate-pages.mjs.
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = data;
  }
  root.AANGAN_DATA = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var agents = [
    {
      id: "ayesha-tariq",
      name: "Ayesha Tariq",
      role: "Founder & principal agent",
      initials: "AT",
      tone: "forest",
      focus: "DHA, Gulberg and Model Town",
      phone: "+92 300 555 0142",
      phoneHref: "+923005550142",
      email: "ayesha@aanganrealty.pk"
    },
    {
      id: "hamza-sheikh",
      name: "Hamza Sheikh",
      role: "Head of sales",
      initials: "HS",
      tone: "brick",
      focus: "Bahria Town, Askari and DHA",
      phone: "+92 300 555 0143",
      phoneHref: "+923005550143",
      email: "hamza@aanganrealty.pk"
    },
    {
      id: "zainab-qureshi",
      name: "Zainab Qureshi",
      role: "Rentals & tenant care",
      initials: "ZQ",
      tone: "marigold",
      focus: "Johar Town, Wapda Town and Cantt",
      phone: "+92 300 555 0144",
      phoneHref: "+923005550144",
      email: "zainab@aanganrealty.pk"
    },
    {
      id: "bilal-chaudhry",
      name: "Bilal Chaudhry",
      role: "Valuations & legal",
      initials: "BC",
      tone: "sand",
      focus: "Model Town, Cantt and Gulberg",
      phone: "+92 300 555 0145",
      phoneHref: "+923005550145",
      email: "bilal@aanganrealty.pk"
    }
  ];

  var zones = [
    {
      slug: "dha-cantt",
      name: "DHA & Cantt",
      blurb: "Wide, quiet streets and established family addresses on the city's greener side."
    },
    {
      slug: "bahria-askari",
      name: "Bahria & Askari",
      blurb: "Planned, gated communities with parks, schools and room for a growing family."
    },
    {
      slug: "gulberg-model-town",
      name: "Gulberg & Model Town",
      blurb: "Old trees, character homes and the shortest walk to a good cup of coffee."
    },
    {
      slug: "johar-wapda",
      name: "Johar Town & Wapda Town",
      blurb: "Practical, well-connected streets with everyday markets and schools close by."
    }
  ];

  var budgets = {
    sale: [
      { value: "upto-1.5cr", label: "Up to PKR 1.5 Crore" },
      { value: "1.5-3cr", label: "PKR 1.5 – 3 Crore" },
      { value: "3-5cr", label: "PKR 3 – 5 Crore" },
      { value: "5cr-plus", label: "PKR 5 Crore and above" }
    ],
    rent: [
      { value: "upto-1lakh", label: "Up to PKR 1 Lakh / month" },
      { value: "1lakh-plus", label: "PKR 1 Lakh+ / month" }
    ]
  };

  var properties = [
    {
      id: "the-courtyard-house",
      ref: "AR-101",
      title: "The Courtyard House",
      tagline: "A white, low-slung villa built around a lawn, a pool and the evening breeze.",
      purpose: "sale",
      type: "Villa",
      beds: 5,
      baths: 6,
      plot: "1 Kanal",
      plotMarla: 20,
      covered: "5,400 sqft",
      price: 72500000,
      priceLabel: "PKR 7.25 Crore",
      location: "DHA Phase 6, Lahore",
      zoneSlug: "dha-cantt",
      zone: "DHA & Cantt",
      featured: true,
      rank: 1,
      agentId: "ayesha-tariq",
      images: [
        { src: "assets/images/p-courtyard-01.webp", alt: "White contemporary villa with a curved swimming pool and terrace" },
        { src: "assets/images/p-courtyard-02.webp", alt: "Lounge with full-height glass doors opening onto a pool terrace" },
        { src: "assets/images/p-courtyard-03.webp", alt: "White kitchen with a marble island, breakfast stools and pendant lights" },
        { src: "assets/images/p-courtyard-04.webp", alt: "Dark-toned main bedroom with a tufted headboard, bedside lamps and a pendant light" }
      ],
      description: [
        "Set on a quiet street off Phase 6's main boulevard, The Courtyard House turns its living spaces toward a private lawn and pool rather than the road. Deep eaves keep the lounge cool through the afternoon, while full-height glass draws the garden in from almost every room.",
        "The kitchen sits at the centre of the plan with a separate service entrance and a walk-in pantry. Upstairs, the main suite opens onto a balcony above the pool; three further bedrooms have en-suite baths. A guest room on the ground floor doubles as a study."
      ],
      features: [
        "Private pool and lawn",
        "Double-height living room",
        "Walk-in pantry",
        "Separate service entrance",
        "Main suite with balcony",
        "Staff quarters with separate access",
        "Covered parking for two cars",
        "Solar panels and backup generator"
      ],
      neighbourhood: "DHA Phase 6 is one of Lahore's greenest planned phases — quiet internal roads, mature trees and a short drive to Phase 6 commercial for groceries, schools and weekend breakfasts.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "brick-and-almond-house",
      ref: "AR-102",
      title: "Brick & Almond House",
      tagline: "Warm brick, open shelving and a kitchen made for long family lunches.",
      purpose: "sale",
      type: "House",
      beds: 4,
      baths: 4,
      plot: "10 Marla",
      plotMarla: 10,
      covered: "3,100 sqft",
      price: 26500000,
      priceLabel: "PKR 2.65 Crore",
      location: "Bahria Town, Lahore",
      zoneSlug: "bahria-askari",
      zone: "Bahria & Askari",
      featured: false,
      rank: 5,
      agentId: "hamza-sheikh",
      images: [
        { src: "assets/images/p-brick-01.webp", alt: "Modern two-storey house in white and brick, with a lawn and stepped entrance" },
        { src: "assets/images/p-brick-02.webp", alt: "Warm living room with grey sofas, plants and a long green artwork" },
        { src: "assets/images/p-brick-03.webp", alt: "White kitchen with open wooden shelves, red cookware and a gas hob" },
        { src: "assets/images/p-brick-04.webp", alt: "Bright bedroom with a gallery wall, plants and mustard cushions" }
      ],
      description: [
        "A modern four-bedroom house on a quiet Bahria Town street, finished in warm brick and lime-washed plaster. The ground floor flows from a sitting room into an open kitchen with a breakfast counter, then out to a small paved courtyard that catches the late sun.",
        "Four bedrooms sit upstairs, including a main suite with a balcony. The fourth bedroom works equally well as a study, and there is a separate TV lounge between the bedrooms."
      ],
      features: [
        "Paved family courtyard",
        "Open kitchen with breakfast counter",
        "Built-in wardrobes throughout",
        "Separate TV lounge",
        "Covered parking for two cars",
        "Water filtration and solar geyser",
        "Gated community security",
        "Close to schools and parks"
      ],
      neighbourhood: "Bahria Town offers gated streets, parks and its own schools and commercial areas. The house is a short drive from the main boulevard and around 25 minutes from Ring Road access.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "the-garden-townhouse",
      ref: "AR-103",
      title: "The Garden Townhouse",
      tagline: "A bright corner townhouse with a jasmine-lined patio and room to grow.",
      purpose: "sale",
      type: "Townhouse",
      beds: 3,
      baths: 3,
      plot: "5 Marla",
      plotMarla: 5,
      covered: "2,050 sqft",
      price: 14500000,
      priceLabel: "PKR 1.45 Crore",
      location: "Johar Town, Lahore",
      zoneSlug: "johar-wapda",
      zone: "Johar Town & Wapda Town",
      featured: false,
      rank: 6,
      agentId: "zainab-qureshi",
      images: [
        { src: "assets/images/p-garden-01.webp", alt: "White modern house framed by dense green plants and a swimming pool" },
        { src: "assets/images/p-garden-02.webp", alt: "Bright living and dining room with pale sofas and large windows" },
        { src: "assets/images/p-garden-03.webp", alt: "Kitchen sink and counter with indoor plants and a wooden stool" },
        { src: "assets/images/p-garden-04.webp", alt: "Minimal grey bedroom with a dark-framed glass door and armchair" }
      ],
      description: [
        "An easy, light-filled corner townhouse on a quiet Johar Town lane. The living and dining areas sit side by side on the ground floor and open onto a small jasmine-lined patio — a private spot for morning chai.",
        "The kitchen has been recently refitted with built-in storage. Upstairs are three bedrooms, including a main suite with a compact balcony, plus a shared bathroom with a full-size tub."
      ],
      features: [
        "Corner plot with extra light",
        "Private jasmine patio",
        "Recently refitted kitchen",
        "Built-in cupboards in two bedrooms",
        "Separate guest washroom",
        "Covered parking for one car",
        "Backup water tank and pump",
        "Short walk to local market and schools"
      ],
      neighbourhood: "Johar Town is practical and well connected: Expo Centre, the Lahore Ring Road and everyday markets are close, and the streets behind Wahdat Road stay relatively calm at weekends.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "askari-corner-house",
      ref: "AR-104",
      title: "Askari Corner House",
      tagline: "A generous corner home with a pool, a deep lawn and space for a full house.",
      purpose: "sale",
      type: "House",
      beds: 5,
      baths: 5,
      plot: "1 Kanal",
      plotMarla: 20,
      covered: "5,000 sqft",
      price: 59000000,
      priceLabel: "PKR 5.90 Crore",
      location: "Askari 11, Lahore",
      zoneSlug: "bahria-askari",
      zone: "Bahria & Askari",
      featured: true,
      rank: 2,
      agentId: "hamza-sheikh",
      images: [
        { src: "assets/images/p-askari-01.webp", alt: "White two-storey corner house with glass balconies and a swimming pool" },
        { src: "assets/images/p-askari-02.webp", alt: "Open-plan lounge with a timber wall, grey sofa and modern fireplace" },
        { src: "assets/images/p-askari-03.webp", alt: "White bathroom with a freestanding bathtub, walk-in shower and plant" },
        { src: "assets/images/p-askari-04.webp", alt: "Dark timber bedroom with floor-to-ceiling windows onto a garden" }
      ],
      description: [
        "This 1 Kanal corner house in Askari 11 has been planned for a large family: two sitting rooms, a formal dining space and a lawn that wraps around two sides. The open kitchen connects to a family breakfast area, and a guest bedroom on the ground floor saves older relatives the stairs.",
        "All five bedrooms are en-suite. The pool terrace is screened from neighbours by mature boundary planting, and there is a separate entrance to the staff quarters."
      ],
      features: [
        "Corner plot with wrap-around lawn",
        "Private swimming pool",
        "Two sitting rooms",
        "Ground-floor guest bedroom",
        "All bedrooms en-suite",
        "Servant quarters with separate entrance",
        "Two covered parking bays",
        "Community security and parks nearby"
      ],
      neighbourhood: "Askari 11 is a well-established, gated neighbourhood with wide roads, parks and easy access to Airport Road and Ring Road. Schools, a commercial market and a community mosque are all within a short drive.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "gulberg-sky-apartment",
      ref: "AR-105",
      title: "Gulberg Sky Apartment",
      tagline: "A sixth-floor apartment with leafy views, a quiet study nook and a building that feels like home.",
      purpose: "sale",
      type: "Apartment",
      beds: 3,
      baths: 3,
      plot: "2,400 sqft",
      plotMarla: 0,
      covered: "2,400 sqft",
      price: 32000000,
      priceLabel: "PKR 3.20 Crore",
      location: "Gulberg III, Lahore",
      zoneSlug: "gulberg-model-town",
      zone: "Gulberg & Model Town",
      featured: false,
      rank: 4,
      agentId: "ayesha-tariq",
      images: [
        { src: "assets/images/p-gulberg-01.webp", alt: "Light-filled apartment sitting room with a gallery wall, plants and a tan leather sofa" },
        { src: "assets/images/p-gulberg-02.webp", alt: "Bedroom with a glass wall opening onto a timber deck and greenery" },
        { src: "assets/images/p-gulberg-03.webp", alt: "White kitchen with open shelving, a stainless range and wooden stools" },
        { src: "assets/images/p-gulberg-04.webp", alt: "Compact white bathroom with a pedestal basin and patterned floor tiles" }
      ],
      description: [
        "On a tree-lined Gulberg III street, this spacious sixth-floor apartment feels more like a house in the sky than a flat. A wide entrance hall leads to a bright sitting room with a wall of windows; a separate dining area and a fitted kitchen sit behind it.",
        "The three bedrooms include a main suite with a dressing area. The building is served by two lifts and a standby generator, and the flat comes with a reserved parking space and a small store room."
      ],
      features: [
        "South-facing sitting room",
        "Reserved covered parking",
        "Dedicated study nook",
        "Main suite with dressing area",
        "Two lifts with standby generator",
        "Filtered water supply",
        "Private store room",
        "Walk to Gulberg cafés and Main Boulevard"
      ],
      neighbourhood: "Gulberg III puts you in the middle of Lahore: old-tree streets, MM Alam Road's cafés and restaurants, and quick access to Main Boulevard. Expect a lively neighbourhood with quiet pockets after dark.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "the-tree-house-model-town",
      ref: "AR-106",
      title: "The Tree House, Model Town",
      tagline: "A modern family home under an old tree, on one of Model Town's quietest streets.",
      purpose: "sale",
      type: "House",
      beds: 4,
      baths: 4,
      plot: "10 Marla",
      plotMarla: 10,
      covered: "3,300 sqft",
      price: 41000000,
      priceLabel: "PKR 4.10 Crore",
      location: "Model Town, Lahore",
      zoneSlug: "gulberg-model-town",
      zone: "Gulberg & Model Town",
      featured: true,
      rank: 3,
      agentId: "bilal-chaudhry",
      images: [
        { src: "assets/images/p-tree-01.webp", alt: "Contemporary timber-and-glass house beneath a large tree at dusk, with warm interior lights" },
        { src: "assets/images/p-tree-02.webp", alt: "Pale living room with a sofa, metal wall art, round coffee table and plants" },
        { src: "assets/images/p-tree-03.webp", alt: "Dining table beside floor-to-ceiling glass and an open staircase" },
        { src: "assets/images/p-tree-04.webp", alt: "White bathroom with a glass shower, round mirror and timber vanity" }
      ],
      description: [
        "They don't build streets like Model Town's anymore — wide, shaded and made for evening walks. Behind its restrained timber-and-white facade, this house opens into a light-flooded sitting room, a separate dining room and an open kitchen.",
        "Glass doors lead to a covered terrace where the garden's oldest tree takes centre stage. The four bedrooms and four baths are arranged for a family that likes having guests, with a small utility yard and covered parking completing the plan."
      ],
      features: [
        "Covered terrace under a mature tree",
        "Open kitchen with utility yard",
        "Separate dining room",
        "Glass-walled sitting room",
        "Two en-suite bedrooms",
        "Guest washroom on ground floor",
        "Covered parking for two cars",
        "Close to Model Town Park and Link Road"
      ],
      neighbourhood: "Model Town is one of Lahore's most established addresses — leafy avenues, low-rise houses, Model Town Park and a short ride to Link Road and Gulberg. It rewards people who value quiet and consistency over the newest thing.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays."
    },
    {
      id: "wapda-town-family-home",
      ref: "AR-107",
      title: "Wapda Town Family Home",
      tagline: "A warm, move-in-ready house on a friendly street, available unfurnished.",
      purpose: "rent",
      type: "House",
      beds: 3,
      baths: 3,
      plot: "5 Marla",
      plotMarla: 5,
      covered: "2,200 sqft",
      price: 180000,
      priceLabel: "PKR 1.8 Lakh / month",
      location: "Wapda Town, Lahore",
      zoneSlug: "johar-wapda",
      zone: "Johar Town & Wapda Town",
      featured: false,
      rank: 7,
      agentId: "zainab-qureshi",
      images: [
        { src: "assets/images/p-wapda-01.webp", alt: "Contemporary timber-clad house with a tall glass entrance and tree-filtered sunlight" },
        { src: "assets/images/p-wapda-02.webp", alt: "Beige living room with a sofa, round coffee table and framed artwork" },
        { src: "assets/images/p-wapda-03.webp", alt: "Kitchen with dark cabinets, a white farmhouse sink and wooden worktops" },
        { src: "assets/images/p-wapda-04.webp", alt: "Reading corner with a mustard armchair and a slim arc floor lamp" }
      ],
      description: [
        "A well-kept five-marla house in Wapda Town with a simple, workable layout for a young family. The ground floor has a warm sitting room, a dining area and a fitted kitchen that opens onto a covered service yard.",
        "Three bedrooms and three baths upstairs include a main bedroom with a small balcony. Recent updates include new ceiling fans, fresh paint and a serviced water pump."
      ],
      features: [
        "Available unfurnished",
        "Newly painted throughout",
        "Fitted kitchen with service yard",
        "Built-in wardrobes in main bedroom",
        "Covered parking for one car",
        "Water filter and pump serviced",
        "Gated street with night guard",
        "Close to Wapda Town market and schools"
      ],
      neighbourhood: "Wapda Town is a calm, established neighbourhood in the city's west, with a reliable local market, schools and easy access to Ghazi Road and Ring Road. It suits families who want space without a long commute.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays. A one-month security deposit and two months' advance rent apply."
    },
    {
      id: "cantt-garden-apartment",
      ref: "AR-108",
      title: "Cantt Garden Apartment",
      tagline: "A leafy two-bedroom flat with a planted balcony and afternoon quiet.",
      purpose: "rent",
      type: "Apartment",
      beds: 2,
      baths: 2,
      plot: "1,450 sqft",
      plotMarla: 0,
      covered: "1,450 sqft",
      price: 95000,
      priceLabel: "PKR 95,000 / month",
      location: "Lahore Cantt, Lahore",
      zoneSlug: "dha-cantt",
      zone: "DHA & Cantt",
      featured: false,
      rank: 8,
      agentId: "bilal-chaudhry",
      images: [
        { src: "assets/images/p-cantt-01.webp", alt: "Dining room with green velvet chairs, a round mirror and leafy plants" },
        { src: "assets/images/p-cantt-02.webp", alt: "Balcony seating with rattan armchairs, cushions and trailing plants" },
        { src: "assets/images/p-cantt-03.webp", alt: "Grey living room with bay windows, a fireplace and armchairs" },
        { src: "assets/images/p-cantt-04.webp", alt: "Bright living room with bay windows, pale sofas and a rug" }
      ],
      description: [
        "A first-floor two-bedroom apartment on a quiet, tree-lined lane in Lahore Cantt. The living room looks out through a wall of windows onto a private balcony filled with plants — the kind of spot that makes a cup of tea feel like an occasion.",
        "A separate dining area sits beside the fitted kitchen. Both bedrooms have built-in storage; the main bedroom opens onto a second, smaller balcony. Car parking is allocated in the building's gated forecourt."
      ],
      features: [
        "Planted private balcony",
        "First-floor apartment",
        "Fitted kitchen with appliance space",
        "Built-in wardrobes in both bedrooms",
        "Allocated gated parking",
        "Standby generator for common areas",
        "Quiet tree-lined lane",
        "Short drive to Cantt bazaars and Main Boulevard"
      ],
      neighbourhood: "Lahore Cantt is green, low-rise and calm, with wide roads and quick access to Gulberg, the airport road and central Lahore. Malls, cafés and schools are close, but the lane itself stays peaceful.",
      viewingNote: "Viewings by appointment, including evenings and Saturdays. A one-month security deposit and one month's advance rent apply."
    }
  ];

  return {
    agents: agents,
    zones: zones,
    budgets: budgets,
    properties: properties
  };
});
