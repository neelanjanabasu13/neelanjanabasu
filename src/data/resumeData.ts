export const resumeData = {
  personal: {
    name: "Neelanjana Basu",
    title: "Product Leader",
    location: "London, UK",
    email: "neelanjanabasu13@gmail.com",
    phone: "+44 07754356953",
    linkedin: "https://www.linkedin.com/in/neelanjana-basu",
    summary:
      "Product leader with 10+ years building and scaling consumer products at Amazon. Deep experience in product strategy, customer-obsessed roadmap ownership, cross-functional execution, and turning ambiguous customer needs into high-impact solutions. Passionate about AI and its power to reshape how software is built and adopted.",
  },
  experience: [
    {
      id: 0,
      company: "Quietcrew Ltd",
      location: "London, UK",
      roles: [
        {
          title: "Founder",
          period: "Feb 2026 – Present",
          description:
            "Building an AI studio for UK small businesses: ready-made agent products and 1:1 consultancy, end to end. Ship LLM and agent products from problem framing to deployed code: multi-step research agents, workplace tooling, voice AI. Won the ElevenLabs hackathon (Jun 2026) and the Slack hackathon with Impact Receipts. Design evals for my own agents: rubrics, reference answers and failure-mode logs, sharpened by contract evaluation work on frontier models.",
          achievements: [] as { metric: string; description: string }[],
        },
      ],
    },
    {
      id: 1,
      company: "Amazon",
      location: "London, UK",
      roles: [
        {
          title: "Senior Product Manager, Consumables",
          period: "Jul 2020 – Sep 2025",
          description:
            "Owned end-to-end product strategy for Amazon's worldwide consumables business (200M+ customers, 20 countries). Operated in deeply ambiguous problem spaces — synthesising signals from large-scale customer data, stakeholder interviews, and market analysis into clear roadmap priorities. Led cross-functional teams across Engineering, UX, ML, and Commercial to ship at velocity.",
          achievements: [
            {
              metric: "$2B",
              description:
                "incremental revenue by launching Add to Cart on Search — scoped ruthlessly, shipped iteratively, scaled to 93% worldwide impressions across 1000+ product types",
            },
            {
              metric: "$250M",
              description:
                "revenue impact by identifying and solving a critical customer pain point around quantity information — drove clarity across 5M+ products through data-driven discovery",
            },
            {
              metric: "100M+",
              description:
                "listings redesigned through SVP-level initiative — led cross-org alignment to resolve foundational data-quality constraints blocking product adoption",
            },
            {
              metric: "$140M",
              description:
                "revenue from EU market expansion — localised five features across markets, navigating compliance and regional stakeholder requirements",
            },
          ],
        },
        {
          title: "Product Manager, Amazon Pantry Europe",
          period: "Jun 2019 – Jun 2020",
          description:
            "Led product strategy for Amazon Pantry across European markets. Managed complex trade-offs during a high-stakes business transition while maintaining zero customer escalations — demonstrating strong operational judgment and stakeholder communication.",
          achievements: [
            {
              metric: "50K",
              description:
                "best-selling products transitioned during business sunset — managed large-scale migration with zero customer escalations through rigorous planning and clear comms",
            },
            {
              metric: "$25M",
              description:
                "revenue driven by automated range-review tool — identified operational bottleneck, scoped an AI-assisted solution, and shipped to production",
            },
          ],
        },
        {
          title: "Product Marketing Manager, BISS Europe",
          period: "Sep 2015 – May 2019",
          description:
            "Founding team member launching Amazon's Industrial supplies store across Europe — a 0-to-1 product serving professional customers. Built deep understanding of how customers discover, evaluate, and adopt new platforms.",
          achievements: [
            {
              metric: "$55M",
              description:
                "revenue from launching two new-to-Amazon categories: Renewable Energy Supplies and Agricultural Equipment — required customer discovery and market validation",
            },
            {
              metric: "90%",
              description:
                "overhead cost reduction through a catalogue data enrichment engine — automated a manual process to enable scale",
            },
            {
              metric: "5%",
              description:
                "conversion boost and 13% traffic increase by redesigning browse experience based on customer feedback and analytics",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      company: "Meru Cabs Company Pvt Ltd",
      location: "Mumbai, India",
      roles: [
        {
          title: "Product Manager",
          period: "May 2013 – Sep 2015",
          description:
            "India's first ride-hailing service. Built a 0-to-1 product vertical from scratch, taking it from concept to launch across 13 cities — full ownership of strategy, roadmap, and cross-functional delivery.",
          achievements: [
            {
              metric: "$5M",
              description:
                "annual revenue from a new product vertical, expanded across 13 Indian cities — demonstrated end-to-end product ownership and rapid market expansion",
            },
          ],
        },
      ],
    },
  ],
  education: [
    {
      institution: "Goa Institute of Management",
      location: "Goa, India",
      degree: "Post Graduate Diploma, Management",
      period: "Jun 2011 – Mar 2013",
      logo: "gim",
    },
    {
      institution: "Gujarat University",
      location: "Ahmedabad, India",
      degree: "Bachelor of Engineering in Instrumentation & Control",
      period: "Jul 2006 – Aug 2010",
      logo: "gu",
    },
  ],
  skills: [
    { name: "Product Strategy", level: 95 },
    { name: "Customer Discovery & Advocacy", level: 95 },
    { name: "0-to-1 Product Development", level: 90 },
    { name: "Cross-functional Leadership", level: 95 },
    { name: "Stakeholder Management", level: 92 },
    { name: "AI & Experimentation", level: 88 },
    { name: "Platform Thinking", level: 90 },
    { name: "Data-Driven Decision Making", level: 90 },
    { name: "Market Expansion & Localisation", level: 88 },
    { name: "Technical Communication", level: 90 },
  ],
  highlights: [
    { value: "$2B+", label: "Revenue Impact" },
    { value: "10+", label: "Years in Product" },
    { value: "200M+", label: "Customers Served" },
    { value: "20+", label: "Countries Impacted" },
  ],
};
