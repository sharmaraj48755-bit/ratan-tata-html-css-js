/**
 * Reusable Entrepreneur Profile Data
 * ---------------------------------------------------------------------------
 * All portfolio content is classified into universal sections:
 *   identity, metrics, pillars, caseStudies, timeline,
 *   philanthropy, honors, quotes, contact
 *
 * Replace the values below (or use "Adapt Profile Schema" in the footer)
 * to reuse this exact website for ANY other entrepreneur.
 */
window.DEFAULT_ENTREPRENEUR_PROFILE = {
  schemaVersion: "1.0",
  profileId: "ratan-naval-tata",
  identity: {
    fullName: "Ratan Naval Tata",
    displayName: "Ratan Tata",
    monogram: "RT",
    roleTitle: "Industrialist, Investor & Philanthropist",
    organization: "Tata Sons · Tata Trusts",
    location: "Mumbai, India",
    tenureLabel: "Dec 28, 1937 – Oct 9, 2024",
    headline: "Stewarding enduring institutions across global markets.",
    summary:
      "Born in Bombay in 1937, Ratan Naval Tata led the Tata Group as Chairman of Tata Sons from March 1991 to December 2012—expanding annual revenue from roughly $4–5 billion to over $100 billion while anchoring nearly two-thirds of group equity in public philanthropy.",
    biography: [
      "Educated at Cornell University (Bachelor of Architecture, 1962) and Harvard Business School (Advanced Management Program, 1975), Ratan Tata joined the Tata Group in 1962 on the shop floor of Tata Steel in Jamshedpur, before leading demanding turnarounds at NELCO (appointed Director-in-Charge in 1971) and Central India Textiles.",
      "Succeeding J. R. D. Tata as Chairman of Tata Sons in March 1991 at the onset of India’s economic liberalization, he unified group companies under the Tata brand and executed landmark cross-border acquisitions including Tetley (2000), Corus Group (2007), and Jaguar Land Rover (2008). Over 60% of Tata revenues eventually originated outside India across more than 100 countries.",
      "After retiring on his 75th birthday on December 28, 2012 (and briefly serving again as interim Chairman in 2016–2017), he chaired Tata Trusts—directing endowments to cancer care, higher education at Cornell, Harvard, and MIT, and Mumbai’s Small Animal Hospital—while personally and via RNT Associates backing more than 35 startups."
    ],
    portraitImage: "images/portrait.jpg",
    portraitAlt:
      "Editorial monochrome portrait representing Ratan Naval Tata in a tailored charcoal suit",
    portraitCaption: "Bombay House Archive · Monograph Edition",
    primaryCtaLabel: "Explore Case Studies",
    secondaryCtaLabel: "Read Chronicle"
  },
  metrics: [
    {
      value: "$100B+",
      label: "Group Revenue Scale",
      timeframe: "1991 → 2012",
      context: "Expanded from ~$4–5B in 1991 to over $100B by December 2012"
    },
    {
      value: "66%",
      label: "Equity Held by Trusts",
      timeframe: "Tata Sons Structure",
      context: "Nearly two-thirds of holding equity funds public Tata Trusts"
    },
    {
      value: "100+",
      label: "Countries Operated In",
      timeframe: "Global Presence",
      context: "Over 60% of group revenues generated outside India"
    },
    {
      value: "35+",
      label: "Startup Investments",
      timeframe: "RNT Associates & Personal",
      context: "Backed Paytm, Ola Electric, Snapdeal, Urban Ladder, Goodfellows & more"
    }
  ],
  pillars: [
    {
      index: "01.",
      title: "Long-Horizon Stewardship",
      description:
        "Evaluated acquisitions and industrial investments over decades rather than quarterly earnings, safeguarding institutional trust and balance-sheet resilience."
    },
    {
      index: "02.",
      title: "Global Industrial Integration",
      description:
        "Paired Indian cost competitiveness and engineering talent with iconic European and British brands—Tetley, Corus, and JLR—to compete globally."
    },
    {
      index: "03.",
      title: "Accessible Innovation",
      description:
        "Challenged teams to engineer everyday breakthroughs from first principles, including the indigenous Tata Indica (1998) and the ₹1 lakh target Tata Nano."
    },
    {
      index: "04.",
      title: "Trust-Led Governance",
      description:
        "Formalized shared brand standards and the Tata Code of Conduct across independent operating companies, maintaining public accountability alongside growth."
    }
  ],
  caseStudies: [
    {
      id: "jaguar-land-rover",
      index: "01",
      title: "Jaguar Land Rover Acquisition & Turnaround",
      subtitle:
        "Restoring two heritage British marques acquired from Ford for $2.3 billion in cash.",
      category: "Global M&A",
      year: "2008",
      role: "Chairman, Tata Motors & Tata Sons",
      organization: "Tata Motors",
      region: "United Kingdom · Global",
      duration: "2008 – 2013",
      featured: true,
      coverImage: "images/jaguar-land-rover.jpg",
      coverAlt: "Sculpted dark metallic grand touring sedan in a charcoal studio",
      summary:
        "In 2008, Tata Motors completed a $2.3 billion all-cash acquisition of Jaguar and Land Rover from Ford Motor Company—widely questioned amid the global financial crisis, yet quickly turned into Tata Motors’ primary profit engine.",
      challenge:
        "While both British marques possessed formidable global design equity, they carried legacy platform costs, declining profitability, and acute liquidity strain during the 2008–2009 credit freeze.",
      strategy:
        "Preserve British engineering leadership and design identity rather than imposing top-down restructuring, sustain R&D investment through the downturn, and expand aggressively across China, North America, and Europe.",
      execution: [
        "Closed the $2.3 billion all-cash transaction with Ford Motor Company in 2008 with transitional supply agreements.",
        "Protected long-cycle capital expenditure for aluminum vehicle architectures and flagship Land Rover & Jaguar launches.",
        "Empowered UK executive leadership while enforcing strict capital discipline and group-level purchasing efficiencies.",
        "Scaled international dealer distribution, turning both brands into the leading profit contributor inside Tata Motors."
      ],
      outcomes: [
        { metric: "$2.3B", label: "All-cash purchase price from Ford (2008)" },
        { metric: "3×+", label: "Revenue scale expansion within five years" },
        { metric: "No. 1", label: "Profit contributor inside Tata Motors" }
      ],
      quote: {
        text: "We wanted to make sure the brands retained their British character and pride while receiving the long-term backing they deserved.",
        attribution: "Post-Acquisition Strategic Mandate"
      },
      domains: ["Cross-Border Acquisition", "Automotive", "Turnaround Strategy"]
    },
    {
      id: "corus-steel",
      index: "02",
      title: "Corus Group plc Acquisition & Steel Scale",
      subtitle:
        "Winning a landmark £6.2 billion auction against Brazil’s CSN to reshape global steel.",
      category: "Global M&A",
      year: "2007",
      role: "Chairman, Tata Steel",
      organization: "Tata Steel",
      region: "United Kingdom · Netherlands · India",
      duration: "2006 – 2010",
      coverImage: "images/corus-steel.jpg",
      coverAlt: "Molten amber steel pouring inside a vast dark steelworks foundry",
      summary:
        "After a fiercely contested bidding war against Brazilian rival CSN, Tata Steel acquired Anglo-Dutch steelmaker Corus Group plc for £6.2 billion (608 pence per share, roughly $12–13 billion)—creating a top-ten global steel producer overnight.",
      challenge:
        "Tata Steel operated among the world’s lowest-cost upstream steelworks in Jamshedpur, yet needed downstream finishing capacity and close customer relationships with European automotive and aerospace manufacturers.",
      strategy:
        "Combine low-cost Indian raw material operations with European metallurgical R&D, specialty grades, and established industrial distribution networks.",
      execution: [
        "Prevailed in the final UK Takeover Panel auction at 608 pence per share, valuing Corus at £6.2 billion.",
        "Formed Tata Steel Europe to coordinate procurement, metallurgy research, and energy-efficiency upgrades across plants.",
        "Balanced cyclical European exposure with Tata Steel’s high-margin domestic production base."
      ],
      outcomes: [
        { metric: "£6.2B", label: "Finalized winning bid (~$12–13B at closing)" },
        { metric: "608p", label: "Final auction share price against CSN" },
        { metric: "Top 10", label: "Global steel producer ranking post-acquisition" }
      ],
      domains: ["Industrial Strategy", "Auction M&A", "Heavy Manufacturing"]
    },
    {
      id: "tata-nano-indica",
      index: "03",
      title: "Tata Indica & Tata Nano Engineering Programs",
      subtitle:
        "From India’s first fully indigenous car (1998) to a clean-sheet ₹1 lakh mobility mandate.",
      category: "Product Innovation",
      year: "2008",
      role: "Executive Sponsor, Tata Motors",
      organization: "Tata Motors",
      region: "Pantnagar · Sanand, India",
      duration: "1998 – 2010",
      coverImage: "images/tata-nano.jpg",
      coverAlt: "Minimalist compact urban city car profile inside a dark concrete gallery",
      summary:
        "Starting with the indigenous Tata Indica (launched December 1998), Ratan Tata pushed automotive design boundaries further with the Tata Nano—opening bookings in March 2009, beginning deliveries from Pantnagar in July 2009, and inaugurating the dedicated Sanand mother plant in June 2010.",
      challenge:
        "Families commuting together on two-wheelers faced high weather and safety risks, yet traditional hatchbacks remained priced out of reach. Meeting a ₹1 lakh ex-factory target demanded rethinking automotive subsystems from scratch.",
      strategy:
        "Empower engineers to question legacy platform assumptions, adopt a space-saving rear-mounted engine layout, and relocate manufacturing swiftly from Singur, West Bengal to Sanand, Gujarat when land disputes halted progress.",
      execution: [
        "Launched the Tata Indica in December 1998 following unveilings at Auto Expo New Delhi and the Geneva Motor Show.",
        "Built initial Tata Nano production at Pantnagar, Uttarakhand, launching customer bookings in March 2009 and deliveries in July 2009.",
        "Inaugurated the dedicated Nano mother plant in Sanand, Gujarat on June 2, 2010.",
        "Documented enduring brand strategy lessons on balancing extreme affordability with customer aspiration."
      ],
      outcomes: [
        { metric: "Dec 1998", label: "Tata Indica indigenous car launch" },
        { metric: "₹1 Lakh", label: "Original ex-factory engineering target" },
        { metric: "Jun 2010", label: "Sanand mother plant inaugurated in Gujarat" }
      ],
      domains: ["Product Engineering", "Clean-Sheet Design", "Manufacturing"]
    },
    {
      id: "tetley-global-consumer",
      index: "04",
      title: "Tetley Group Leveraged Buyout",
      subtitle:
        "The pioneering £271 million acquisition that inaugurated India’s outbound global M&A era.",
      category: "Consumer & Brand",
      year: "2000",
      role: "Chairman, Tata Tea",
      organization: "Tata Consumer Products",
      region: "United Kingdom · North America · India",
      duration: "2000 – 2005",
      coverImage: "images/tetley-tea.jpg",
      coverAlt: "Matte black cast-iron teapot, dark cup, and loose tea leaves on slate stone",
      summary:
        "In 2000, Tata Tea (now Tata Consumer Products) acquired UK tea icon Tetley Group for approximately £271 million ($450 million) via a leveraged buyout—marking the first major acquisition of a global consumer brand by an Indian enterprise.",
      challenge:
        "Plantation-heavy tea operations faced volatile commodity cycles and thin margins, while developed retail shelves in Britain, Canada, and Australia remained dominated by Western heritage brands.",
      strategy:
        "Acquire an established global consumer brand using ring-fenced leveraged financing, integrate global leaf procurement with Tetley’s brand equity, and shift decisively toward branded beverages.",
      execution: [
        "Structured a £271 million ($450 million) leveraged buyout—a breakthrough financing template for Indian corporates.",
        "Preserved Tetley’s marketing and consumer trust while consolidating sourcing, blending, and supply chain operations.",
        "Broadened distribution globally into specialty blends, green teas, and international retail partnerships."
      ],
      outcomes: [
        { metric: "£271M", label: "Acquisition value (~$450M) in 2000" },
        { metric: "First", label: "Major global consumer brand LBO from India" },
        { metric: "No. 2", label: "Global branded tea footprint post-close" }
      ],
      domains: ["Consumer Brands", "Leveraged Buyout", "Global Retail"]
    },
    {
      id: "tcs-public-scale",
      index: "05",
      title: "Tata Consultancy Services Landmark IPO",
      subtitle:
        "Raising ₹5,420 crore ($1.17 billion) in India’s largest private-sector listing of its era.",
      category: "Technology & Venture",
      year: "2004",
      role: "Chairman, Tata Sons & TCS",
      organization: "Tata Consultancy Services",
      region: "India · North America · Europe",
      duration: "2004 – 2012",
      coverImage: "images/tcs-campus.jpg",
      coverAlt: "Modern glass corporate campus illuminated with warm tungsten light at twilight",
      summary:
        "In July–August 2004, Tata Consultancy Services completed its historic initial public offering—raising approximately ₹5,420 crore ($1.17 billion), India’s first $1 billion+ private-sector IPO and the foundation for a global IT powerhouse.",
      challenge:
        "Accelerating global demand for enterprise software modernization demanded deep capital reserves, international delivery centers, and public-market transparency to win long-term Fortune 500 contracts.",
      strategy:
        "List TCS publicly to unlock institutional credibility and growth capital while keeping its delivery culture firmly anchored in long-term client relationships and engineering talent development.",
      execution: [
        "Completed the ₹5,420 crore ($1.17 billion) IPO across July–August 2004, setting a new domestic capital-markets benchmark.",
        "Expanded global software delivery campuses across North America, Europe, Latin America, and Asia-Pacific.",
        "Reinvested steadily into domain consulting, banking platforms, and large-scale graduate hiring pipelines."
      ],
      outcomes: [
        { metric: "₹5,420 Cr", label: "Capital raised (~$1.17B) in 2004 IPO" },
        { metric: "No. 1", label: "India’s first $1B+ private-sector IPO" },
        { metric: "Global", label: "Top-tier enterprise IT services benchmark" }
      ],
      domains: ["Enterprise Technology", "Public Markets", "Capital Formation"]
    },
    {
      id: "rnt-associates-startups",
      index: "06",
      title: "RNT Associates & Indian Startup Portfolio",
      subtitle:
        "Backing over 35 founders across fintech, EV mobility, commerce, and senior care.",
      category: "Technology & Venture",
      year: "2009",
      role: "Founder & Angel Investor",
      organization: "RNT Associates · RNT Capital Advisors",
      region: "Mumbai · Bengaluru · Singapore",
      duration: "2009 – 2024",
      coverAlt: "RNT Associates venture portfolio card",
      summary:
        "Through his personal investments alongside RNT Associates and RNT Capital Advisors (founded 2009), Ratan Tata backed more than 35 startups—including Paytm, Ola & Ola Electric, Snapdeal, Urban Ladder, Cure.fit, CarDekho, CashKaro, Moglix, BlueStone, Tracxn, Ampere Vehicles, and Goodfellows.",
      challenge:
        "First-generation Indian founders tackling digital payments, electric mobility, B2B supply chains, and senior companionship often lacked patient early mentorship and institutional signaling.",
      strategy:
        "Deploy selective personal capital alongside trusted reputation and direct founder counsel—focusing on ethics, scalable utility, and mission-driven teams.",
      execution: [
        "Backed digital & commerce pioneers including Paytm (One97), Snapdeal, Urban Ladder, CashKaro, Zivame, BlueStone, and Teabox.",
        "Invested in mobility, health, and B2B platforms including Ola & Ola Electric, Ampere Vehicles, CarDekho, Cure.fit, Lybrate, Moglix, Avanti Finance, Slice, and Tracxn.",
        "Personally supported Goodfellows (founded by Shantanu Naidu), a companionship venture serving senior citizens, alongside pet-care platform DogSpot."
      ],
      outcomes: [
        { metric: "35+", label: "Early & growth-stage startups backed" },
        { metric: "2009", label: "RNT Associates / Capital Advisors founded" },
        { metric: "Multi-Sector", label: "Fintech, EVs, SaaS, commerce & senior care" }
      ],
      domains: ["Venture Investing", "Founder Mentorship", "Startup Ecosystem"]
    }
  ],
  timeline: [
    {
      period: "1962",
      role: "B.Arch Graduate & Shop-Floor Apprentice",
      organization: "Cornell University · Tata Steel",
      location: "Ithaca & Jamshedpur",
      highlight:
        "Graduated with a Bachelor of Architecture from Cornell University (started 1955) and began working on the shop floor of Tata Steel in Jamshedpur."
    },
    {
      period: "1971",
      role: "Director-in-Charge",
      organization: "NELCO (National Radio & Electronics)",
      location: "Mumbai, India",
      highlight:
        "Appointed to turn around the struggling industrial electronics firm, establishing his reputation for disciplined operational recovery."
    },
    {
      period: "1975",
      role: "Advanced Management Program Alumnus",
      organization: "Harvard Business School",
      location: "Boston, USA",
      highlight:
        "Completed executive management training at Harvard before taking broader leadership roles across Tata Industries in 1981."
    },
    {
      period: "Mar 1991 – Dec 2012",
      role: "Chairman",
      organization: "Tata Sons",
      location: "Mumbai · Global",
      highlight:
        "Succeeded J. R. D. Tata. Grew revenue from ~$4–5B to $100B+, led Tetley (2000), TCS IPO (2004), Corus (2007), Tata Nano (2008–10), and JLR (2008)."
    },
    {
      period: "2012 – Oct 2024",
      role: "Chairman Emeritus & Chairman, Tata Trusts",
      organization: "Tata Trusts · RNT Associates",
      location: "Mumbai, India",
      highlight:
        "Retired Dec 28, 2012 (interim Chairman 2016–17). Championed cancer care, MIT/Cornell/Harvard endowments, Mumbai’s Small Animal Hospital, and 35+ startups until October 9, 2024."
    }
  ],
  philanthropy: {
    sectionTitle: "Tata Trusts & Enduring Philanthropy",
    intro:
      "Anchored at Bombay House, Mumbai, the philanthropic Tata Trusts hold nearly two-thirds of Tata Sons equity—channeling industrial dividends permanently into public health, global academic endowments, rural resilience, and veterinary care.",
    initiatives: [
      {
        index: "01.",
        title: "Tata Memorial Hospital & Cancer Care Grid",
        focusArea: "Oncology · Public Health",
        scale: "Founded 1941 · National Network",
        description:
          "Building on Tata Memorial Hospital in Parel, Mumbai (established by Sir Dorabji Tata Trusts in 1941 and handed to government administration in 1962), Tata Trusts scaled a nationwide cancer care network spanning Kolkata, Assam, Andhra Pradesh, Uttar Pradesh, and Jharkhand."
      },
      {
        index: "02.",
        title: "Cornell University $50M Endowment",
        focusArea: "Higher Education · Nutrition",
        scale: "$25M Scholarships + $25M TCI",
        description:
          "Provided a $50 million endowment via the Tata Education and Development Trust: $25M established the need-based Tata Scholarship Fund for Indian undergraduates, and $25M founded the Tata-Cornell Institute for Agriculture and Nutrition (TCI)."
      },
      {
        index: "03.",
        title: "Harvard Business School & MIT Partnerships",
        focusArea: "Design · Executive Research",
        scale: "Tata Hall & MIT Tata Center",
        description:
          "Supported Tata Hall for residential executive education at Harvard Business School, the Mittal South Asia Institute, and the MIT Tata Center of Technology and Design (founded 2012) developing affordable energy, water, and healthcare technologies."
      },
      {
        index: "04.",
        title: "Small Animal Hospital, Mahalaxmi",
        focusArea: "Veterinary Infrastructure",
        scale: "98,000 sq ft · 5 Stories · 200+ Beds",
        description:
          "Realized Ratan Tata’s personal vision for world-class pet healthcare in India—a 5-story tertiary hospital in Mahalaxmi, Mumbai with 24/7 emergency care, specialized ICUs, MRI, CT scan, X-ray, and advanced surgical suites."
      }
    ]
  },
  honors: [
    {
      year: "2023",
      title: "Honorary Officer of the Order of Australia (AO)",
      issuer: "Government of Australia",
      scope: "Distinguished service to bilateral trade, investment, and philanthropy"
    },
    {
      year: "2023",
      title: "Maharashtra Udyog Ratna Award",
      issuer: "Government of Maharashtra",
      scope: "Inaugural recipient honoring lifetime industrial leadership"
    },
    {
      year: "2021",
      title: "Assam Baibhav",
      issuer: "Government of Assam",
      scope: "Highest civilian award of Assam for cancer care contributions (conferred 2022)"
    },
    {
      year: "2014",
      title: "Honorary Knight Grand Cross (GBE)",
      issuer: "United Kingdom · Queen Elizabeth II",
      scope: "Honorary British award for UK–India industrial and philanthropic ties"
    },
    {
      year: "2009",
      title: "Honorary Knight Commander (KBE)",
      issuer: "United Kingdom · Queen Elizabeth II",
      scope: "Honorary British knighthood for trade and industry services"
    },
    {
      year: "2008",
      title: "Padma Vibhushan",
      issuer: "Government of India",
      scope: "India’s second-highest civilian honor"
    },
    {
      year: "2000",
      title: "Padma Bhushan",
      issuer: "Government of India",
      scope: "India’s third-highest civilian honor"
    }
  ],
  quotes: [
    {
      text: "Ups and downs in life are very important to keep us going, because a straight line even in an ECG means we are not alive.",
      context: "On resilience and executive perspective"
    },
    {
      text: "Take the stones people throw at you, and use them to build a monument.",
      context: "On responding to criticism while building ambitiously"
    },
    {
      text: "If you want to walk fast, walk alone. But if you want to walk far, walk together.",
      context: "On institution building and collaborative leadership"
    }
  ],
  contact: {
    sectionTitle: "Official Offices & Correspondence",
    intro:
      "Verified institutional headquarters and public correspondence details for Tata Trusts at Bombay House. Submit an inquiry below to save a structured note locally, or replace this block via the profile schema to use for any other entrepreneur.",
    officeName: "Tata Trusts · Registered Office",
    responseWindow: "Official Trust Phone: +91-22-6665 8282",
    address: "Bombay House, 24 Homi Mody Street, Fort, Mumbai 400001, India",
    email: "www.tatatrusts.org",
    inquiryCategories: [
      "Archival & Research Inquiry",
      "Philanthropy & Grants",
      "Institutional Partnerships",
      "Press & Media"
    ],
    channels: [
      {
        label: "Administrative Office",
        value: "26th Floor, Centre 1, World Trade Centre, Cuffe Parade, Mumbai 400005"
      },
      {
        label: "Official Switchboard",
        value: "+91-22-6665 8282"
      },
      {
        label: "Official Portal",
        value: "www.tatatrusts.org",
        note: "Verified public portal for Tata Trusts initiatives and grants"
      }
    ]
  }
};

/**
 * Starter template demonstrating how to swap in any other entrepreneur.
 */
window.STARTER_ENTREPRENEUR_PROFILE = {
  schemaVersion: "1.0",
  profileId: "custom-entrepreneur",
  identity: {
    fullName: "Aarav Mehta",
    displayName: "Aarav Mehta",
    monogram: "AM",
    roleTitle: "Founder, Operator & Investor",
    organization: "Meridian Industrial Holdings",
    location: "Bengaluru · London",
    tenureLabel: "2011 – Present",
    headline: "Building resilient infrastructure for the next century.",
    summary:
      "Replace this summary with a concise two-sentence executive thesis describing your ventures, operating philosophy, and long-term impact.",
    biography: [
      "Add your founding story, early domain training, and defining first venture here.",
      "Summarize how you scale organizations, deploy capital, or lead cross-border operations."
    ],
    portraitAlt: "Portrait of Aarav Mehta",
    portraitCaption: "Executive Studio Portrait",
    primaryCtaLabel: "Explore Case Studies",
    secondaryCtaLabel: "Read Chronicle"
  },
  metrics: [
    { value: "$420M", label: "Enterprise Value Built", timeframe: "2014 → 2026", context: "Across two operating companies" },
    { value: "18", label: "Markets Served", timeframe: "Global Footprint", context: "Software, logistics, and clean energy" },
    { value: "1,200+", label: "Team Members", timeframe: "Peak Headcount", context: "Distributed engineering hubs" },
    { value: "24", label: "Founder Investments", timeframe: "Seed & Series A", context: "Climate and industrial AI startups" }
  ],
  pillars: [
    { index: "01.", title: "First-Principles Engineering", description: "Focus on durable technical moats and unit economics." },
    { index: "02.", title: "Capital Discipline", description: "Pair ambitious growth with resilient balance sheets." },
    { index: "03.", title: "Talent Density", description: "Entrust exceptional operators with clear ownership." },
    { index: "04.", title: "Measurable Stewardship", description: "Align commercial success with long-term community impact." }
  ],
  caseStudies: [
    {
      id: "flagship-venture",
      index: "01",
      title: "Gridline Energy Storage Turnaround",
      subtitle: "Scaling commercial battery logistics across four industrial corridors.",
      category: "Climate Infrastructure",
      year: "2024",
      role: "Co-Founder & CEO",
      organization: "Gridline Systems",
      region: "India · Europe",
      duration: "2021 – 2024",
      featured: true,
      coverAlt: "Gridline Energy Storage",
      summary: "Add a crisp overview of your flagship venture, acquisition, or product transformation.",
      challenge: "Describe the core structural bottleneck or operational hurdle.",
      strategy: "Explain your pivotal strategic bet.",
      execution: ["Key operational milestone 1.", "Key partnership or capital decision 2."],
      outcomes: [
        { metric: "4.2×", label: "ARR growth across three years" },
        { metric: "38%", label: "Unit hardware cost reduction" },
        { metric: "140+", label: "Industrial deployments" }
      ],
      domains: ["Clean Energy", "Hardware", "Scaling"]
    }
  ],
  timeline: [
    { period: "2016 – 2021", role: "Founder & CEO", organization: "Northport Systems", location: "Bengaluru", highlight: "Scaled freight platform to international acquisition." },
    { period: "2021 – Present", role: "Managing Partner", organization: "Meridian Holdings", location: "Bengaluru · London", highlight: "Acquiring and building durable industrial technology businesses." }
  ],
  philanthropy: {
    sectionTitle: "Civic & Foundation Initiatives",
    intro: "Highlight your foundation work, scholarships, or non-profit board commitments.",
    initiatives: [
      { index: "01.", title: "Vocational Engineering Scholarships", focusArea: "STEM Access", scale: "250+ Fellows", description: "Annual tuition and mentorship grants for first-generation engineers." }
    ]
  },
  honors: [
    { year: "2025", title: "Industrial Innovator of the Year", issuer: "Global Infrastructure Forum", scope: "Grid decarbonization leadership" }
  ],
  quotes: [
    { text: "Durability beats velocity whenever you are building institutions meant to outlast their founders.", context: "On long-horizon entrepreneurship" }
  ],
  contact: {
    sectionTitle: "Inquiries & Correspondence",
    intro: "Reach out regarding board advisory, acquisitions, speaking, or co-investments.",
    officeName: "Office of Aarav Mehta",
    responseWindow: "Response within 2 business days",
    address: "Indiranagar, Bengaluru · Mayfair, London",
    email: "office@meridian-example.com",
    inquiryCategories: ["Board & Advisory", "Investment & M&A", "Speaking & Media", "Foundation"],
    channels: [{ label: "Primary Hubs", value: "Bengaluru & London" }]
  }
};
