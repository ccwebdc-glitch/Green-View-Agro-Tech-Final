import type { FaqItem } from "../components/SeoHead";

export interface InternalLinkItem {
  label: string;
  to: string;
  description: string;
}

export interface BlogSeoEnhancement {
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  imgAlt: string;
  faqs: FaqItem[];
  internalLinks: InternalLinkItem[];
  additionalSection?: string;
  expandedContent?: string;
  distinctFocusNote?: string;
}

export const blogSeoEnhancements: Record<number, BlogSeoEnhancement> = {
  1: {
    seoTitle: "PM Surya Ghar ₹0 Electricity Bill Math Explained | West Bengal",
    metaDescription:
      "See how net-zero electricity bills work with a 3 kW rooftop solar plant in West Bengal, including net metering math and the fixed-charge caveat.",
    keywords:
      "zero electricity bill solar India, PM Surya Ghar net zero math, 3 kW solar WBSEDCL bill, rooftop solar West Bengal",
    imgAlt: "Rooftop solar installation showing how PM Surya Ghar helps West Bengal households offset electricity bills",
    distinctFocusNote:
      "This guide focuses specifically on the net-zero billing equation and the role of fixed utility charges—not system sizing or rejection rules.",
    additionalSection: `#### Practical reality check for West Bengal homes
Even when your solar system exports as many energy units as your home imports in a billing cycle, electricity bills can still include fixed charges, meter rent, or minimum charges set by WBSEDCL or CESC. Checking your last 12 bills separately for energy charges versus fixed charges gives you a realistic expectation before installation.
- Always compare seasonal generation: summer sunshine boosts output, while overcast monsoon weeks produce fewer units.
- Match your daytime appliances (water pumps, washing machines, water purifiers) to solar hours to use more power directly.`,
    faqs: [
      {
        question: "Does rooftop solar make the total electricity bill literally ₹0 every month?",
        answer:
          "Energy charges can drop close to zero when net exports offset imports, but fixed charges, demand charges, or minimum meter charges from WBSEDCL or CESC may still appear on your bill.",
      },
      {
        question: "Why does the central subsidy cap help households targeting a net-zero bill?",
        answer:
          "Under PM Surya Ghar, the central subsidy covers ₹30,000 per kW for the first 2 kW and ₹18,000 for the third kW (capped at ₹78,000), lowering upfront cost for typical residential capacities up to 3 kW.",
      },
      {
        question: "What happens if my solar plant generates fewer units during the monsoon?",
        answer:
          "During cloudy monsoon months you draw any shortfall from the grid. Net metering tracks imports and exports across the billing period according to your DISCOM's current tariff rules.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "End-to-end rooftop solar design, DISCOM approval, and subsidy support in West Bengal.",
      },
      {
        label: "1 kW vs 2 kW vs 3 kW Decision Guide",
        to: "/blog/1-kw-vs-2-kw-vs-3-kw-a-real-west-bengal-family-s-decision-breakdown",
        description: "Compare residential capacities based on actual household usage.",
      },
      {
        label: "How Net Metering Works (WBSEDCL)",
        to: "/blog/how-net-metering-works-wbsedcl-bill",
        description: "Detailed look at bidirectional metering and West Bengal rooftop rules.",
      },
      {
        label: "Book a Free Bill & Site Assessment",
        to: "/contact",
        description: "Have our West Bengal team review your actual electricity bills.",
      },
    ],
  },

  3: {
    seoTitle: "6 Reasons PM Surya Ghar Applications Get Rejected & How to Fix",
    metaDescription:
      "Avoid common PM Surya Ghar subsidy rejections: name mismatches, IFSC errors, non-ALMM/DCR panels, ownership gaps, shading, and early installation.",
    keywords:
      "PM Surya Ghar rejection reasons, solar subsidy application rejected, DCR ALMM panel check, WBSEDCL solar subsidy errors",
    imgAlt: "Checklist for preventing PM Surya Ghar rooftop solar subsidy application rejections in West Bengal",
    additionalSection: `#### Pre-submission audit for WBSEDCL & CESC applicants
Before clicking submit on the national portal (pmsuryaghar.gov.in), verify these five items on one table:
- Spellings and initials match identically across your Aadhaar card, PAN card, electricity bill, and bank passbook.
- Your mobile number linked to Aadhaar is active to receive OTPs during verification.
- The quotation explicitly lists panel brand, module wattage, ALMM/DCR compliance, and inverter model.
- You have written DISCOM feasibility approval before letting any mounting or wiring work begin.
- You keep a PDF copy of every uploaded document, photo, and the final commissioning certificate.`,
    faqs: [
      {
        question: "What is the single most common reason PM Surya Ghar subsidy gets delayed?",
        answer:
          "Name mismatches across the electricity bill, Aadhaar card, PAN card, and bank account are among the most frequent causes of delay or rejection during Direct Benefit Transfer verification.",
      },
      {
        question: "Can I install solar panels first and apply for PM Surya Ghar later?",
        answer:
          "No. Installing before registering on the national portal and receiving DISCOM feasibility approval can disqualify your installation from receiving the subsidy.",
      },
      {
        question: "Why must panels be DCR and ALMM compliant?",
        answer:
          "To qualify for the central PM Surya Ghar subsidy, installations must use approved domestically manufactured DCR modules supplied through a portal-registered vendor.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Registration & Installation",
        to: "/services?tab=pmsuryaghar",
        description: "Work with a registered vendor for verified WBSEDCL and CESC submissions.",
      },
      {
        label: "Documents Needed for Subsidy & Loan",
        to: "/blog/documents-needed-to-apply-for-solar-subsidy-and-loan",
        description: "Full checklist of household and loan paperwork before you apply.",
      },
      {
        label: "PM Surya Ghar Yojana in West Bengal",
        to: "/blog/pm-surya-ghar-yojana-west-bengal",
        description: "Overview of subsidy slabs, eligibility, and step-by-step portal process.",
      },
      {
        label: "Verify Your Documents With Us",
        to: "/contact",
        description: "Request a pre-submission review before starting your application.",
      },
    ],
  },

  6: {
    seoTitle: "Selling Your House With Solar: Does PM Surya Ghar Subsidy Transfer?",
    metaDescription:
      "Understand what happens to PM Surya Ghar rooftop solar subsidy when you sell a home, and what buyers and sellers in West Bengal should check.",
    keywords:
      "sell house with rooftop solar, PM Surya Ghar subsidy transfer, buying home with solar India, electricity connection solar subsidy",
    imgAlt: "Residential house with rooftop solar panels illustrating subsidy transfer rules when property ownership changes",
    additionalSection: `#### Checklist for West Bengal buyers and sellers
If a home with an existing rooftop solar plant is being sold or transferred under WBSEDCL or CESC:
- **Ask for commissioning documents:** Collect the portal commissioning certificate, net metering agreement, panel/inverter datasheets, and warranty papers.
- **Check consumer number history:** Confirm whether a PM Surya Ghar subsidy was previously claimed on that domestic electricity connection.
- **Confirm equipment warranties:** Verify with the vendor or manufacturer whether product and inverter warranties carry over after name transfer on the electricity connection.
- **Update utility records promptly:** Complete the name-change process with the DISCOM so future net-metering credits and bills reflect the new owner.`,
    faqs: [
      {
        question: "If I buy a house with existing PM Surya Ghar solar, can I claim a new subsidy?",
        answer:
          "No. Because the subsidy is linked to the residential connection history rather than resetting with each owner, a second central subsidy cannot be claimed for that same connection.",
      },
      {
        question: "What documents should a home buyer request for an installed solar system?",
        answer:
          "Buyers should collect the installation invoice, commissioning certificate, net metering agreement, panel DCR certificate, inverter details, and remaining product/performance warranty documents.",
      },
      {
        question: "Does the existing solar system still save money for the new homeowner?",
        answer:
          "Yes. While the one-time subsidy does not repeat, the new owner continues to benefit from the electricity generated by the panels once the utility account is properly transferred.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Solutions",
        to: "/services?tab=pmsuryaghar",
        description: "Explore compliant rooftop solar installation and documentation support.",
      },
      {
        label: "Solar Panel Maintenance Checklist",
        to: "/blog/solar-panel-maintenance-checklist",
        description: "Keep an inherited or existing rooftop solar system performing properly.",
      },
      {
        label: "From Site Survey to Installation",
        to: "/blog/from-site-survey-to-installation-complete-process",
        description: "See every commissioning document created during a rooftop solar project.",
      },
      {
        label: "Speak With Our Solar Team",
        to: "/contact",
        description: "Get clarity on connection transfers or planning a rooftop solar setup.",
      },
    ],
  },

  7: {
    seoTitle: "PM Surya Ghar vs Diesel Inverter vs Grid Bill: 10-Year Comparison",
    metaDescription:
      "Compare rooftop solar under PM Surya Ghar against diesel/inverter backup and staying on the grid over 10 years for West Bengal homes.",
    keywords:
      "PM Surya Ghar vs inverter, rooftop solar vs diesel generator, 10 year solar comparison West Bengal, home backup comparison",
    imgAlt: "Comparison of rooftop solar, diesel generator backup, and grid electricity bills for West Bengal homes",
    additionalSection: `#### Important grid-tied backup note for West Bengal
A standard **on-grid** PM Surya Ghar rooftop solar system shuts down automatically during a grid power cut for utility safety (anti-islanding). If your area experiences frequent evening outages or monsoon storm cuts, decide early whether you want:
- **On-grid solar + a small existing inverter** for essential lights and fans during outages, or
- **A hybrid solar setup** with battery storage if extended daytime and nighttime backup is essential.
Check the comparison with your local vendor before finalizing equipment.`,
    faqs: [
      {
        question: "Does a standard on-grid PM Surya Ghar system work during a power cut?",
        answer:
          "No. For safety reasons, standard on-grid solar inverters automatically shut off during grid outages so electricity does not back-feed into utility lines. Backup requires a separate inverter/battery or a hybrid system.",
      },
      {
        question: "Why compare options over 10 years instead of just upfront price?",
        answer:
          "Grid electricity, diesel fuel, and inverter battery replacements create recurring expenses every year, whereas solar shifts most spending upfront while generating power across a long equipment lifespan.",
      },
      {
        question: "Which option suits a home with reliable power and high summer AC bills?",
        answer:
          "When outages are rare and daytime/summer bills are the main expense, an on-grid rooftop solar system with net metering typically addresses bill costs far more directly than fuel-based backup.",
      },
    ],
    internalLinks: [
      {
        label: "On-Grid vs Off-Grid vs Hybrid Solar",
        to: "/blog/on-grid-vs-off-grid-vs-hybrid-solar",
        description: "Decide whether grid-tied or battery-backed solar fits your outage pattern.",
      },
      {
        label: "Solar Payback Period Guide",
        to: "/blog/solar-payback-period-how-to-calculate-it",
        description: "Step-by-step formula to calculate your own payback using actual bills.",
      },
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Get a custom comparison built around your real WBSEDCL or CESC bill.",
      },
      {
        label: "Request a Free Comparison",
        to: "/contact",
        description: "Book a free site visit anywhere in West Bengal.",
      },
    ],
  },

  9: {
    seoTitle: "1 kW vs 2 kW vs 3 kW Solar: West Bengal Family Sizing Guide",
    metaDescription:
      "Decide between 1 kW, 2 kW, and 3 kW rooftop solar in West Bengal using real monthly unit usage, roof space, and PM Surya Ghar subsidy slabs.",
    keywords:
      "1 kW vs 2 kW vs 3 kW solar, rooftop solar size calculator West Bengal, PM Surya Ghar subsidy slab, home solar sizing",
    imgAlt: "Rooftop solar sizing comparison between 1 kW, 2 kW, and 3 kW systems for West Bengal households",
    distinctFocusNote:
      "This article focuses exclusively on choosing the right kW capacity from your household appliance load and annual electricity bill history.",
    additionalSection: `#### Quick West Bengal roof-space & meter check
Before locking in 1 kW, 2 kW, or 3 kW, verify two physical details on site:
- **Shadow-free RCC roof area:** Plan roughly 8–10 square metres per kW, keeping clear of water tanks, parapet walls, and tall neighboring trees.
- **Sanctioned load on your bill:** Check whether your existing single-phase or three-phase sanctioned load matches the plant capacity you plan to apply for under WBSEDCL or CESC rules.
- **Future load:** If you plan to add an extra air conditioner or electric vehicle charger soon, discuss expansion-ready inverter and mounting layout during the survey.`,
    faqs: [
      {
        question: "Should every household install 3 kW just to get the maximum ₹78,000 subsidy?",
        answer:
          "No. System size should follow your real annual electricity usage and roof space. Buying unused capacity raises upfront cost without producing proportional bill savings.",
      },
      {
        question: "How much shadow-free roof area is usually needed for a 3 kW system?",
        answer:
          "Plan for roughly 8 to 10 square metres of usable shadow-free roof area per kW, depending on panel wattage and mounting tilt.",
      },
      {
        question: "Can a family increase capacity later if electricity use grows?",
        answer:
          "Yes, expansion is often possible subject to roof area, inverter compatibility, sanctioned load, and DISCOM approval. However, the central PM Surya Ghar subsidy remains capped at 3 kW per household.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Accurate kW sizing based on your last 12 electricity bills.",
      },
      {
        label: "PM Surya Ghar Subsidy in West Bengal",
        to: "/blog/pm-surya-ghar-yojana-west-bengal",
        description: "Review eligibility, DCR rules, and portal application steps.",
      },
      {
        label: "From Site Survey to Installation",
        to: "/blog/from-site-survey-to-installation-complete-process",
        description: "Understand what happens during your technical roof inspection.",
      },
      {
        label: "Book a Free Sizing Visit",
        to: "/contact",
        description: "Get a site-specific recommendation for your home.",
      },
    ],
  },

  10: {
    seoTitle: "JanSamarth Solar Loan Explained: Low-Interest PM Surya Ghar Finance",
    metaDescription:
      "Learn how PM Surya Ghar solar loans via JanSamarth work, what documents banks request, and how subsidy prepayment affects your EMI.",
    keywords:
      "JanSamarth solar loan, PM Surya Ghar loan process, rooftop solar EMI India, solar loan documents West Bengal",
    imgAlt: "Guide to applying for collateral-free rooftop solar loans through the JanSamarth portal under PM Surya Ghar",
    additionalSection: `#### Confirm current lender terms before signing
Interest rates, processing charges, tenure options, and prepayment rules are set by participating public-sector banks and can change over time. Before finalizing any solar loan:
- Ask your bank branch to confirm the exact current interest rate, total repayable amount, and whether prepayment with your subsidy carries any fee.
- Confirm the sequence with your lender—some banks prefer portal registration and feasibility approval before loan sanction.
- Compare your expected monthly EMI against realistic average monthly bill savings (including cloudy monsoon months).`,
    faqs: [
      {
        question: "Are PM Surya Ghar solar loan interest rates fixed permanently?",
        answer:
          "No. Concessional rates and loan conditions are determined by participating banks and may be revised from time to time. Always confirm the latest rate and terms directly with your lender or on the official JanSamarth portal.",
      },
      {
        question: "What basic paperwork do banks usually ask for on smaller residential solar loans?",
        answer:
          "For smaller residential systems (up to 3 kW), many participating lenders primarily ask for KYC documents, a recent electricity bill, and an itemised quotation from a registered vendor, though exact requirements vary by bank.",
      },
      {
        question: "Should I apply for the subsidy and loan in a specific order?",
        answer:
          "Yes. Typically you register on the PM Surya Ghar portal first and coordinate feasibility and vendor quotation details before bank sanction. Always verify sequencing with your chosen lender.",
      },
    ],
    internalLinks: [
      {
        label: "Documents Needed for Subsidy & Loan",
        to: "/blog/documents-needed-to-apply-for-solar-subsidy-and-loan",
        description: "Complete document checklist for households, societies, and MSMEs.",
      },
      {
        label: "Solar Payback Period Calculator Guide",
        to: "/blog/solar-payback-period-how-to-calculate-it",
        description: "Learn how to compare monthly loan EMI against realistic solar savings.",
      },
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "End-to-end vendor quotation and portal coordination support.",
      },
      {
        label: "Ask About Financing Support",
        to: "/contact",
        description: "Get help preparing an itemised quotation for your bank application.",
      },
    ],
  },

  12: {
    seoTitle: "Net Metering Explained Simply (With a Real Electricity Bill Example)",
    metaDescription:
      "New to rooftop solar? Understand bidirectional net metering in plain language using a simple unit-banking analogy and sample bill walkthrough.",
    keywords:
      "net metering explained simply, bidirectional solar meter example, how solar net meter works, rooftop solar billing India",
    imgAlt: "Simple visual explanation of bidirectional solar net metering tracking imported and exported electricity units",
    distinctFocusNote:
      "This beginner-friendly explainer uses a simple bank-account analogy to clarify how units flow both ways. For WBSEDCL-specific 2025 regulatory rules and tariff tips, see our dedicated WBSEDCL guide.",
    additionalSection: `#### Quick glossary for first-time solar owners
- **Import units:** Electricity your home draws from WBSEDCL or CESC (mainly evenings, nights, and cloudy hours).
- **Export units:** Surplus solar electricity flowing from your roof back into the grid during sunny daytime hours.
- **Net units:** Total imports minus total exports over the billing cycle, billed according to your DISCOM's applicable slab and rules.
- **Need WBSEDCL-specific rules?** Read our detailed [WBSEDCL Net Metering Guide](/blog/how-net-metering-works-wbsedcl-bill) for West Bengal's regulatory framework and practical ways to reduce your bill.`,
    faqs: [
      {
        question: "What is the difference between a normal meter and a net meter?",
        answer:
          "A normal meter only records electricity pulled from the grid. A bidirectional net meter records both units imported from the grid and surplus solar units exported to the grid.",
      },
      {
        question: "Do I lose extra solar electricity generated when I am away during the day?",
        answer:
          "No. Under net metering, unused daytime solar power exports into the grid and is tracked as export units that help offset electricity you use later in the evening or at night.",
      },
      {
        question: "Where can I read West Bengal's specific WBSEDCL net metering rules?",
        answer:
          "Check our companion guide on how net metering works with WBSEDCL bills for state-specific rules, metering options, and step-by-step approval guidance.",
      },
    ],
    internalLinks: [
      {
        label: "WBSEDCL Net Metering & Bill-Cutting Guide",
        to: "/blog/how-net-metering-works-wbsedcl-bill",
        description: "In-depth guide to West Bengal rules, net billing, and WBSEDCL slabs.",
      },
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Complete net meter application and DISCOM coordination.",
      },
      {
        label: "From Site Survey to Installation",
        to: "/blog/from-site-survey-to-installation-complete-process",
        description: "See where net meter installation fits in the project timeline.",
      },
      {
        label: "Ask About Net Metering",
        to: "/contact",
        description: "Confirm net meter readiness for your WBSEDCL or CESC connection.",
      },
    ],
  },

  13: {
    seoTitle: "Why Drip Irrigation Uses Far Less Water Than Flood Irrigation",
    metaDescription:
      "Compare root-zone drip irrigation against flood and overhead watering, and see how water-use efficiency improves crop health in West Bengal.",
    keywords:
      "drip irrigation water efficiency, drip vs flood irrigation, root zone watering West Bengal, micro irrigation benefits",
    imgAlt: "Precision drip irrigation tubing delivering water directly to crop root zones to reduce evaporation and runoff",
    distinctFocusNote:
      "This guide focuses on water-use efficiency physics—evaporation, runoff, and root-zone moisture. For choosing between drip and sprinkler layouts by crop type, read our comparison guide.",
    additionalSection: `#### Practical maintenance habits for long-lasting drip lines
Good water-use efficiency only lasts when emitters stay clean. In West Bengal districts with iron-rich or silty borewell water, build these simple routines into your schedule:
- Flush screen or disc filters regularly based on your water source clarity.
- Periodically flush sub-main and lateral end-caps to clear trapped sediment.
- Check emitters during irrigation runs to catch kinks, rodent bites, or clogs early.
Explore our completed field installations on the [Completed Projects page](/projects) to see real drip setups in Birbhum.`,
    faqs: [
      {
        question: "Why does drip irrigation reduce weed growth between crop rows?",
        answer:
          "Because water is delivered directly at the crop root zone instead of flooding or spraying the entire soil surface, spaces between rows stay drier, limiting weed seed germination.",
      },
      {
        question: "How does drip irrigation help reduce fungal disease pressure?",
        answer:
          "Unlike overhead watering that leaves foliage wet for long periods, drip keeps crop leaves dry while maintaining steady root-zone moisture—especially useful in humid West Bengal weather.",
      },
      {
        question: "What type of water filtration does a drip system need?",
        answer:
          "Filtration depends on the water source. Borewell, pond, and canal sources typically require properly sized screen, disc, or sand filters to prevent clogging small emitters.",
      },
    ],
    internalLinks: [
      {
        label: "Drip & Micro Irrigation Services",
        to: "/services?tab=irrigation",
        description: "Hydraulic design, filtration, and installation across West Bengal.",
      },
      {
        label: "Drip vs Sprinkler Irrigation Guide",
        to: "/blog/drip-vs-sprinkler-irrigation",
        description: "Compare which irrigation layout fits your specific crop.",
      },
      {
        label: "Completed Irrigation Projects",
        to: "/projects",
        description: "See real drip and sprinkler installations completed in Birbhum.",
      },
      {
        label: "Book a Farm Water Assessment",
        to: "/contact",
        description: "Get custom drip layout advice for your soil and water source.",
      },
    ],
  },

  15: {
    seoTitle: "Drip Irrigation Cost vs Crop Loss Risk: Subsidy Guide for Farmers",
    metaDescription:
      "Evaluate drip irrigation investment against weather risk, water stress, and government micro-irrigation support available to West Bengal farmers.",
    keywords:
      "drip irrigation subsidy West Bengal, PMKSY micro irrigation cost, crop loss protection drip irrigation, farmer irrigation guide",
    imgAlt: "Vegetable cultivation using drip irrigation to protect crop yields during uneven rainfall and heat stress",
    additionalSection: `#### Verify active subsidy terms before ordering
Subsidy shares, unit cost norms, and application windows under PMKSY – Per Drop More Crop and state horticulture schemes depend on farmer category, district, and current government notifications. Before purchasing equipment:
- Check active eligibility with your local block agriculture or horticulture office.
- Keep updated land records, Aadhaar, bank passbook, and crop details ready.
- Compare complete system specifications—pipe grade, emitter spacing, filter capacity, and after-sales spare parts—not just the lowest per-acre price.`,
    faqs: [
      {
        question: "Does drip irrigation eliminate crop loss from weather completely?",
        answer:
          "No irrigation system removes every weather risk, but drip irrigation helps protect crops against irregular rainfall, moisture stress, and excess surface humidity compared to open flood watering.",
      },
      {
        question: "What factors change the installation cost of drip irrigation per acre?",
        answer:
          "Row and plant spacing, distance from the water source, pump capacity, filtration needs (pond vs borewell), fertigation units, and automation level all influence the final cost.",
      },
      {
        question: "Where should West Bengal farmers confirm current micro-irrigation subsidies?",
        answer:
          "Farmers should confirm current rates, eligible categories, and application steps directly with their local block agriculture or horticulture office before placing an order.",
      },
    ],
    internalLinks: [
      {
        label: "Drip & Micro Irrigation Services",
        to: "/services?tab=irrigation",
        description: "Custom farm design with BIS-approved irrigation components.",
      },
      {
        label: "Polyhouse & Protected Cultivation",
        to: "/services?tab=polyhouse",
        description: "Combine precision drip fertigation with controlled-environment farming.",
      },
      {
        label: "View Completed Farm Projects",
        to: "/projects",
        description: "Review real irrigation and polyhouse installations across West Bengal.",
      },
      {
        label: "Check Your Irrigation Options",
        to: "/contact",
        description: "Speak directly with our West Bengal agricultural engineering team.",
      },
    ],
  },

  21: {
    seoTitle: "PM Surya Ghar Yojana West Bengal: Subsidy, Rules & How to Apply",
    metaDescription:
      "Complete West Bengal guide to PM Surya Ghar Muft Bijli Yojana: ₹30,000–₹78,000 central subsidy slabs, WBSEDCL/CESC eligibility, DCR rules, and portal steps.",
    keywords:
      "PM Surya Ghar Yojana West Bengal, WBSEDCL solar subsidy, CESC rooftop solar subsidy, DCR solar panels West Bengal",
    imgAlt: "PM Surya Ghar Muft Bijli Yojana rooftop solar guide for WBSEDCL and CESC households in West Bengal",
    distinctFocusNote:
      "This is the main West Bengal overview of PM Surya Ghar covering subsidy slabs, eligibility, DCR requirements, and the 8-step portal workflow.",
    faqs: [
      {
        question: "Who is eligible for PM Surya Ghar in West Bengal?",
        answer:
          "Homeowners with a valid domestic electricity connection from WBSEDCL or CESC, a suitable house roof, no prior rooftop solar subsidy claim on that connection, and installation through a registered vendor using DCR solar panels.",
      },
      {
        question: "Does the PM Surya Ghar subsidy increase for 5 kW or 10 kW homes?",
        answer:
          "No. The central subsidy is capped at ₹78,000 (₹30,000 per kW for the first 2 kW and ₹18,000 for the 3rd kW). Larger residential systems receive the same ₹78,000 central cap.",
      },
      {
        question: "Why is a DCR certificate mandatory?",
        answer:
          "Only systems built with Domestic Content Requirement (DCR) modules made using Indian-manufactured cells qualify for the central subsidy. Always verify the DCR certificate before installation.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Registered vendor installation across WBSEDCL and CESC areas.",
      },
      {
        label: "6 Reasons Applications Get Rejected",
        to: "/blog/6-reasons-pm-surya-ghar-applications-get-rejected-and-how-to-avoid-every-one",
        description: "Avoid paperwork, name-mismatch, and ALMM/DCR pitfalls.",
      },
      {
        label: "Documents Needed for Subsidy & Loan",
        to: "/blog/documents-needed-to-apply-for-solar-subsidy-and-loan",
        description: "Keep your KYC, bill, ownership proof, and bank papers ready.",
      },
      {
        label: "Book a Free Home Site Survey",
        to: "/contact",
        description: "Schedule a WBSEDCL or CESC solar feasibility check.",
      },
    ],
  },

  26: {
    seoTitle: "Drip vs Sprinkler Irrigation: Crop-by-Crop Guide for Farmers",
    metaDescription:
      "Choose between drip and sprinkler irrigation for West Bengal farms. Compare crops, water saving, fertigation, layout, and maintenance side by side.",
    keywords:
      "drip vs sprinkler irrigation, which irrigation is better, sprinkler irrigation West Bengal, micro irrigation crop guide",
    imgAlt: "Sprinkler irrigation system watering open-field crops compared with root-zone drip irrigation",
    distinctFocusNote:
      "This guide focuses on choosing between drip and sprinkler systems by crop spacing, canopy, and field shape. For water-efficiency math against flood watering, see our water-efficiency guide.",
    additionalSection: `#### Matching irrigation type to common West Bengal crops
- **Drip irrigation** generally suits spaced row crops and perennial plantings where targeted root watering and dry foliage help—such as vegetables, banana plantations, orchards, and polyhouse crops.
- **Portable sprinklers or rainguns** generally suit closely planted field crops, pulses, nurseries, lawns, or root crops needing uniform overhead coverage across larger plots.
- **Field examples:** See our [Completed Projects page](/projects) for a drip installation in a Labpur banana plantation, a 75 mm portable sprinkler in Bolpur, and a 75 mm raingun installation in Mayureswar-1.`,
    faqs: [
      {
        question: "Can one farm use both drip and sprinkler irrigation?",
        answer:
          "Yes. Many farms use drip lines for vegetables, orchards, or polyhouse beds and portable sprinklers for closely spaced field crops, depending on pump head and seasonal crop plans.",
      },
      {
        question: "Which system is easier to move between leased or seasonal plots?",
        answer:
          "Portable sprinkler sets with quick-coupling pipes are generally easier to shift across temporary or seasonal plots than fixed drip laterals laid along crop rows.",
      },
      {
        question: "Which method is better for applying water-soluble fertilizers?",
        answer:
          "Drip irrigation is better suited for precision fertigation because nutrients travel directly to the root zone without wetting the leaves or wasting fertilizer between rows.",
      },
    ],
    internalLinks: [
      {
        label: "Drip & Sprinkler Irrigation Services",
        to: "/services?tab=irrigation",
        description: "Get crop-matched hydraulic design from authorized dealers.",
      },
      {
        label: "Completed Irrigation Projects",
        to: "/projects",
        description: "See real drip, sprinkler, and raingun installations in Birbhum.",
      },
      {
        label: "Why Drip Uses Less Water Than Flood",
        to: "/blog/the-90-vs-50-water-math-why-drip-irrigation-wins-every-single-time",
        description: "Deep dive into evaporation, runoff, and root-zone efficiency.",
      },
      {
        label: "Consult Our Irrigation Team",
        to: "/contact",
        description: "Share your crop and acreage for a tailored layout recommendation.",
      },
    ],
  },

  31: {
    seoTitle: "How Net Metering Works & How to Cut Your WBSEDCL Bill",
    metaDescription:
      "Learn how bidirectional net metering works for WBSEDCL rooftop solar in West Bengal, including net vs gross metering, approval steps, and bill-saving tips.",
    keywords:
      "WBSEDCL net metering, West Bengal rooftop solar rules, net metering vs gross metering, reduce WBSEDCL bill solar",
    imgAlt: "Rooftop solar installation showing how WBSEDCL bidirectional net metering reduces electricity bills",
    distinctFocusNote:
      "This is the comprehensive West Bengal regulatory and bill-reduction guide covering WBSEDCL net metering, net billing vs gross metering, and 10 practical bill-cutting habits.",
    faqs: [
      {
        question: "What is the difference between net metering, net billing, and gross metering?",
        answer:
          "Net metering offsets imported and exported units directly within the billing rules. Net billing values exports and imports at separate rates in money terms. Gross metering sends all solar power to the grid separately from household consumption.",
      },
      {
        question: "Does Green View Agro Tech coordinate the WBSEDCL net meter process?",
        answer:
          "Yes. As part of turnkey rooftop solar installations, we assist with feasibility documentation, net meter application coordination, inspection prep, and commissioning paperwork.",
      },
      {
        question: "Should I verify the latest WBERC and WBSEDCL rules before applying?",
        answer:
          "Yes. State rooftop solar regulations, settlement terms, and metering fees are updated periodically by WBERC and WBSEDCL, so always confirm current rules during your feasibility check.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "WBSEDCL & CESC rooftop solar with net metering coordination.",
      },
      {
        label: "Net Metering Explained Simply",
        to: "/blog/net-metering-explained-like-you-re-12-years-old-with-a-real-bill-example",
        description: "Quick beginner unit-banking analogy if you are new to solar.",
      },
      {
        label: "From Site Survey to Installation",
        to: "/blog/from-site-survey-to-installation-complete-process",
        description: "Full 10-step rooftop solar project timeline.",
      },
      {
        label: "Get a WBSEDCL Bill Review",
        to: "/contact",
        description: "Talk to our engineers about your connection and net meter steps.",
      },
    ],
  },

  33: {
    seoTitle: "On-Grid vs Off-Grid vs Hybrid Solar: Which Suits Your Home?",
    metaDescription:
      "Compare on-grid, off-grid, and hybrid rooftop solar systems for West Bengal homes. Check power-cut backup, battery cost, net metering, and subsidy fit.",
    keywords:
      "on-grid vs off-grid vs hybrid solar, hybrid solar West Bengal, solar inverter types, PM Surya Ghar system type",
    imgAlt: "Comparison of on-grid, off-grid, and hybrid solar systems for residential rooftops in West Bengal",
    faqs: [
      {
        question: "Which solar system type is typically installed under PM Surya Ghar?",
        answer:
          "Most PM Surya Ghar residential installations are grid-tied (on-grid) systems connected via a net meter, because they avoid battery replacement costs and qualify for net-metering benefits. Confirm current eligibility rules on the official portal before choosing another configuration.",
      },
      {
        question: "Which system keeps lights and fans running during a power cut?",
        answer:
          "Off-grid and hybrid systems include battery storage that supplies backup power during grid outages. Standard on-grid systems shut down during a power cut for safety.",
      },
      {
        question: "Can I add a battery later if I start with an on-grid solar system?",
        answer:
          "Only if your inverter is specifically hybrid-ready or if you add an external AC-coupled backup/inverter setup. Plan for future backup needs before selecting your inverter.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Rooftop Solar",
        to: "/services?tab=pmsuryaghar",
        description: "Compare system designs suited to your local power reliability.",
      },
      {
        label: "Solar vs Diesel Inverter vs Grid Bill",
        to: "/blog/pm-surya-ghar-vs-diesel-inverter-vs-just-paying-the-bill-the-honest-10-year-comparison",
        description: "Review a 10-year comparison of backup and grid choices.",
      },
      {
        label: "Solar Payback Period Guide",
        to: "/blog/solar-payback-period-how-to-calculate-it",
        description: "Calculate how system cost affects your payback timeline.",
      },
      {
        label: "Discuss Your Roof & Outages",
        to: "/contact",
        description: "Get honest advice on on-grid vs hybrid for your area.",
      },
    ],
  },

  37: {
    seoTitle: "Rooftop Solar for Shops & Small Businesses in West Bengal",
    metaDescription:
      "Cut commercial electricity bills for shops, clinics, offices, and small businesses in West Bengal. Learn sizing, system types, steps, and financing checks.",
    keywords:
      "rooftop solar for shops West Bengal, commercial solar small business, business solar net metering WBSEDCL, CESC commercial solar",
    imgAlt: "Commercial rooftop solar panels powering a shop and small business during peak daytime hours",
    additionalSection: `#### West Bengal checklist for shop & office owners
Commercial tariffs are generally higher than domestic slabs, and shops use most of their power during sunny daytime hours—a strong match for rooftop solar. Before requesting quotes in West Bengal:
- Confirm with your DISCOM (WBSEDCL or CESC) whether your sanctioned load and roof rights cover the planned plant size.
- Remember that **PM Surya Ghar central subsidy is strictly for residential consumers and housing societies**, not commercial shops.
- Ask for an itemised quote showing panel brand, inverter warranty, mounting structure wind-load rating (important in cyclone-prone districts), net meter scope, and GST.`,
    faqs: [
      {
        question: "Are shops and small offices eligible for the PM Surya Ghar residential subsidy?",
        answer:
          "No. The PM Surya Ghar central subsidy applies to residential households and eligible housing societies (GHS/RWA), not commercial or shop electricity connections.",
      },
      {
        question: "Why does daytime business operation work well with rooftop solar?",
        answer:
          "Shops, clinics, and offices typically run lights, fans, computers, refrigeration, and ACs during daylight hours, allowing direct solar self-consumption against higher commercial tariffs.",
      },
      {
        question: "What documents should a shop owner check before installing rooftop solar?",
        answer:
          "Verify roof ownership or written landlord consent, sanctioned load on the commercial bill, structural strength of the roof or tin shed, and local DISCOM net-metering requirements.",
      },
    ],
    internalLinks: [
      {
        label: "Solar for Small Industries & MSMEs",
        to: "/blog/solar-for-small-industries-and-msmes",
        description: "Understand non-subsidy economics, depreciation, and CAPEX vs OPEX.",
      },
      {
        label: "Solar Payback Period Guide",
        to: "/blog/solar-payback-period-how-to-calculate-it",
        description: "Build a conservative payback model using your commercial tariff.",
      },
      {
        label: "Solar Engineering Services",
        to: "/services?tab=pmsuryaghar",
        description: "Learn how our team handles site surveys and DISCOM coordination.",
      },
      {
        label: "Request a Commercial Site Survey",
        to: "/contact",
        description: "Get a clear itemised quotation for your shop or office roof.",
      },
    ],
  },

  38: {
    seoTitle: "Solar Panel Maintenance Checklist for West Bengal Homes",
    metaDescription:
      "Keep your rooftop solar plant generating efficiently year-round with this monthly, seasonal, and annual maintenance checklist tailored to dust and monsoon weather.",
    keywords:
      "solar panel maintenance checklist, cleaning solar panels India, rooftop solar monsoon care, solar inverter troubleshooting",
    imgAlt: "Clean rooftop solar panel array maintained for consistent generation across West Bengal seasons",
    additionalSection: `#### Seasonal maintenance notes for West Bengal
West Bengal's weather shifts sharply between dry dusty winters, intense summers, and heavy monsoon storms—plan simple checks around those seasons:
- **Pre-summer (February–March):** Clean panels gently with plain water early in the morning or evening so winter dust doesn't cut peak summer generation.
- **Pre-monsoon (May–June):** Visually inspect mounting clamps, earthing connections, conduit seals, and roof drains ahead of Kalbaisakhi gusts and heavy rain.
- **Post-monsoon (October):** Clear fallen leaves, bird droppings, and algae streaks, and confirm generation readings match your seasonal baseline.`,
    faqs: [
      {
        question: "How often should I clean rooftop solar panels?",
        answer:
          "In dusty areas, gently rinsing panels every 2 to 4 weeks—early morning or evening when panels are cool—helps avoid dust buildup. Avoid harsh detergents or standing on the glass.",
      },
      {
        question: "What should I do if daily solar generation suddenly drops?",
        answer:
          "Check your inverter display or monitoring app for fault lights, verify the AC/DC isolators haven't tripped, look for new shade or heavy bird droppings, and contact your installer if output stays low.",
      },
      {
        question: "Should homeowners climb onto the roof to inspect wiring themselves?",
        answer:
          "No. Visual checks from a safe distance and monitoring app readings are fine for homeowners; electrical testing, DC cable inspections, and elevated roof work should be handled by qualified technicians.",
      },
    ],
    internalLinks: [
      {
        label: "From Site Survey to Installation",
        to: "/blog/from-site-survey-to-installation-complete-process",
        description: "See warranty, commissioning, and post-installation care steps.",
      },
      {
        label: "On-Grid vs Off-Grid vs Hybrid Solar",
        to: "/blog/on-grid-vs-off-grid-vs-hybrid-solar",
        description: "Understand inverter and battery maintenance differences.",
      },
      {
        label: "PM Surya Ghar Solar Support",
        to: "/services?tab=pmsuryaghar",
        description: "Explore professional rooftop solar installation and service support.",
      },
      {
        label: "Schedule a Service Check",
        to: "/contact",
        description: "Contact our West Bengal technicians for solar inspection or advice.",
      },
    ],
  },

  40: {
    seoTitle: "Solar Installation Process: 10 Steps from Site Survey to Power",
    metaDescription:
      "Follow the complete 10-step rooftop solar process—from bill audit and site survey to installation, net meter inspection, commissioning, and subsidy release.",
    keywords:
      "rooftop solar installation process, site survey to net meter, solar commissioning steps West Bengal, PM Surya Ghar timeline",
    imgAlt: "Step-by-step rooftop solar installation process from technical site survey to commissioning and net metering",
    faqs: [
      {
        question: "Why should a site survey always happen before signing a solar contract?",
        answer:
          "A physical survey checks shade patterns, usable RCC or tin-shed area, structural strength, cable routing, and sanctioned load so your quote reflects real site requirements instead of guesses.",
      },
      {
        question: "When does the net meter get installed?",
        answer:
          "The bidirectional net meter is installed after the solar system is mounted and wired, your installation details are submitted on the portal, and your DISCOM completes its inspection.",
      },
      {
        question: "What documents should you receive at handover?",
        answer:
          "Collect the final invoice, panel and inverter serial numbers, datasheets, DCR certificate (for subsidy projects), net metering agreement, commissioning certificate, and written warranty terms.",
      },
    ],
    internalLinks: [
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Turnkey execution from initial survey through commissioning.",
      },
      {
        label: "Documents Needed for Subsidy & Loan",
        to: "/blog/documents-needed-to-apply-for-solar-subsidy-and-loan",
        description: "Prepare every paper required before Step 5 of the process.",
      },
      {
        label: "6 Reasons Applications Get Rejected",
        to: "/blog/6-reasons-pm-surya-ghar-applications-get-rejected-and-how-to-avoid-every-one",
        description: "Prevent avoidable delays between submission and approval.",
      },
      {
        label: "Book Step 1: Free Site Survey",
        to: "/contact",
        description: "Start your rooftop solar project with an honest roof assessment.",
      },
    ],
  },

  41: {
    seoTitle: "Solar Water Pumps for Farms: Sizing, Types & West Bengal Guide",
    metaDescription:
      "Practical guide to solar water pumps for Indian farmers: surface vs submersible types, borewell sizing checklist, PM-KUSUM basics, and maintenance tips.",
    keywords:
      "solar water pump agriculture, surface vs submersible solar pump, solar pump West Bengal, PM-KUSUM solar pump guide",
    imgAlt: "2HP solar water pump installation powering agricultural irrigation in Paschim Bardhaman, West Bengal",
    expandedContent: `### Solar Water Pumps: How Farmers Are Cutting Their Irrigation Bills to Zero

Diesel engines and unreliable grid connections are two of the biggest recurring headaches for farmers. A solar water pump replaces fuel purchases and day-to-day pumping electricity charges with sunlight—delivering water directly when crops need it most.

#### How a solar pumping system works
A solar water pump setup consists of four core parts:
- **Solar PV array:** Captures sunlight during daytime hours and converts it into DC electricity.
- **Pump controller (VFD/MPPT):** Regulates power smoothly so the motor starts reliably even as sunlight rises and falls across the morning and afternoon.
- **Solar pump & motor (AC or DC):** Draws water from a borewell, open well, pond, or canal.
- **Delivery pipeline or storage:** Sends water directly into field channels, drip/sprinkler lines, or an elevated storage tank for gravity-fed watering later.

#### Surface vs submersible solar pumps: choosing the right type
Picking the wrong pump type wastes money and cuts water output. The choice starts with your water source depth:

| Feature | Surface Solar Pump | Submersible Solar Pump |
| :--- | :--- | :--- |
| **Best water source** | Open wells, ponds, canals, shallow water tables | Deep borewells and tubewells |
| **Motor placement** | Above ground near the water edge | Submerged below water level inside the borewell |
| **Key check before buying** | Suction head limit and seasonal water-level drop | Total dynamic head (depth + pipe friction + tank height) |
| **Typical farm pairing** | Surface channels or shallow micro-irrigation | Overhead tanks, drip, and sprinkler systems |

#### Real installations across West Bengal
Green View Agro Tech has installed both surface and submersible agricultural solar pump systems—including **2HP Surface** systems in Paschim Bardhaman (Andal) and Purba Medinipur (Kolaghat), and **5HP Submersible** systems in Birbhum (Sainthia and Nalhati-II) and Paschim Bardhaman (Durgapur–Faridpur). You can view technical specifications on our [Completed Projects page](/projects).

#### Practical sizing checklist before you buy
Never select pump HP based on a neighbour's field alone. Check these five details on your own plot:
- **Water source & seasonal depth:** Record both monsoon and peak-summer water levels so the pump doesn't run dry in April–May.
- **Daily water requirement:** Estimate litres needed per day based on crop type, acreage, and soil drainage.
- **Total dynamic head:** Measure vertical lift plus horizontal pipe length to the farthest corner of your field.
- **Shadow-free panel area:** Place the solar structure where trees, bunds, or nearby sheds will not shade the modules during peak sun hours.
- **Irrigation pairing:** Pairing a solar pump with [drip or sprinkler irrigation](/services?tab=irrigation) spreads the same pumped water over more area with less loss.

#### What to know about subsidies and schemes (PM-KUSUM)
Central and state programmes such as **PM-KUSUM** support eligible farmers with standalone solar pumps and solarisation of existing grid-connected pumps. Because subsidy shares, component rules, pump HP slabs, and application windows vary by state and change over time, always confirm the current notification with your block agriculture office or the official portal before paying any advance.

#### Simple maintenance habits
With no diesel engine, pistons, or carburettors to overhaul, ongoing care is straightforward:
- Rinse solar panels with clean water every few weeks during dusty seasons to protect output.
- Inspect cable insulation, MC4 connectors, and the mounting structure after storms.
- Never let a submersible pump run dry—confirm the controller has dry-run protection enabled.
- Keep the controller box shaded, ventilated, and protected from heavy rainwater splash.

#### Getting started
Before ordering equipment, request a site-specific hydraulic assessment covering water depth, crop plan, and pipeline layout. Explore our [Solar Pumping Services](/services?tab=solar) or [contact our West Bengal field team](/contact) to check the right capacity for your farmland.`,
    faqs: [
      {
        question: "Do solar water pumps work on cloudy days?",
        answer:
          "Yes, they still operate at reduced flow when daylight is diffused, though output drops significantly compared to clear sun. Planning a storage tank helps maintain steady irrigation schedules.",
      },
      {
        question: "Should I buy a surface or submersible solar pump?",
        answer:
          "Surface pumps suit shallow sources such as ponds, canals, and open wells within safe suction limits. Submersible pumps are designed for deep borewells where the motor sits underwater.",
      },
      {
        question: "Can a solar pump connect directly to drip or sprinkler irrigation?",
        answer:
          "Yes—with proper pressure and hydraulic sizing (or via a storage tank). Matching pump discharge, filtration, and lateral layout prevents uneven pressure or clogged emitters.",
      },
    ],
    internalLinks: [
      {
        label: "Solar Pumping Systems Service",
        to: "/services?tab=solar",
        description: "2HP to 7.5HP surface and submersible solar pump installation in West Bengal.",
      },
      {
        label: "Completed Solar Pump Projects",
        to: "/projects",
        description: "View real solar pump installations in Birbhum, Paschim Bardhaman, and Purba Medinipur.",
      },
      {
        label: "Drip & Micro Irrigation Services",
        to: "/services?tab=irrigation",
        description: "Pair solar pumping with water-saving drip or sprinkler lines.",
      },
      {
        label: "Solar Panels for Your Farm Guide",
        to: "/blog/solar-panels-for-your-farm-cost-and-savings-guide",
        description: "Explore non-irrigation farm uses like cold storage, dairy, and polyhouses.",
      },
    ],
  },

  42: {
    seoTitle: "Solar Panels for Your Farm: Uses, Sizing & Savings Checklist",
    metaDescription:
      "Learn how farms in West Bengal use solar for pumps, cold rooms, poultry ventilation, polyhouses, and workshops—plus how to evaluate cost and payback honestly.",
    keywords:
      "solar panels for farm, agricultural solar cost India, farm solar payback checklist, solar for polyhouse and dairy West Bengal",
    imgAlt: "Submersible solar pump and agricultural solar array installed on a farm in Birbhum, West Bengal",
    expandedContent: `### Solar Panels for Your Farm: A Simple Cost and Savings Guide

Solar power is no longer only for large commercial factories or city homes. Farms of many sizes use solar panels to cut diesel spending, avoid unreliable rural grid supply, and run essential daytime equipment predictably.

#### Five practical ways farms use solar
Unlike homes that peak in the evening, most farm energy loads happen during the day—right when solar output is strongest:

| Farm Application | What Solar Powers | Key Benefit |
| :--- | :--- | :--- |
| **Crop irrigation** | Surface or submersible water pumps | Removes recurring diesel or daytime pumping bills |
| **Dairy & cold rooms** | Chilling units, milk coolers, small cold storage | Protects perishable produce from daytime power cuts |
| **Poultry & livestock** | Ventilation fans, lighting, feed equipment | Supports steady shed conditions during hot West Bengal summers |
| **Polyhouses & nurseries** | Drip fertigation pumps, foggers, circulation fans | Helps maintain controlled humidity and watering schedules |
| **Farmhouse & workshop** | Lighting, tools, fodder cutters, battery charging | Cuts reliance on noisy backup generators |

#### Understanding what shapes the system cost
There is no single price tag for "farm solar." The final investment depends on real engineering choices:
- **System capacity (kW or HP):** Driven by your highest daytime appliance loads and daily operating hours.
- **System type:** Direct DC solar pumping vs on-grid (with net metering where eligible) vs off-grid/hybrid with batteries for night-time refrigeration or lighting.
- **Mounting structure:** Elevated ground-mount structures for open fields or corrosion-resistant roof mounts for tin sheds and cattle barns.
- **Cable runs & site layout:** Long distances between the solar array, shed, and borewell require thicker cables to limit voltage drop.
- **Protection & warranty:** Earthing, lightning arresters, surge protection, inverter warranty, and local technician support.

#### How to work out payback honestly
Avoid relying solely on brochure promises. Use this simple framework based on your own farm records:
1. **Track 12 months of energy spend:** Add up actual diesel fuel bills (plus engine servicing) and electricity bills specifically tied to the loads solar will replace.
2. **Account for seasonal variation:** Monsoon cloud cover reduces output, while dry winter and summer months yield higher generation.
3. **Include future upkeep:** Remember periodic panel cleaning, cable checks, and eventual battery/inverter replacement if your setup uses storage.
4. **Compare net cost:** Divide your realistic net upfront outlay (after any verified applicable scheme support) by conservative annual savings.

#### Check eligibility carefully before planning subsidies
Different schemes cover different farm assets—for example, **PM-KUSUM** covers eligible solar pumps, **PMKSY – Per Drop More Crop** supports micro-irrigation, and **MIDH** supports eligible protected cultivation like polyhouses. Residential rooftop schemes such as PM Surya Ghar generally do **not** apply to commercial agricultural sheds. Always verify current guidelines with your block agriculture or horticulture office before finalizing your budget.

#### Choosing the right farm solar supplier
A farm environment brings dust, humidity, wind, and long cable runs. Before signing with any vendor, check:
- Written panel and inverter brands, wattage, and warranty durations.
- Clear explanation of earthing, surge protection, and structure wind-load suitability.
- Real reference installations in your district (see our [Completed Projects](/projects)).
- Accessible after-sales support if a pump controller, filter, or cable needs repair mid-season.

Explore our [Solar Pumping](/services?tab=solar), [Irrigation](/services?tab=irrigation), and [Polyhouse](/services?tab=polyhouse) services, or [reach out to our West Bengal team](/contact) for a practical assessment tailored to your farm.`,
    faqs: [
      {
        question: "Can solar panels power a polyhouse or poultry shed?",
        answer:
          "Yes. Properly sized solar systems can power drip fertigation pumps, foggers, ventilation fans, and lighting. Night-time or continuous loads require either grid connectivity or battery storage.",
      },
      {
        question: "Does a farm shed qualify for the PM Surya Ghar household subsidy?",
        answer:
          "PM Surya Ghar is designed for residential domestic connections and housing societies, not commercial agricultural sheds. Farmers should check agricultural schemes such as PM-KUSUM for eligible pump systems.",
      },
      {
        question: "What is the most important cost factor besides solar panels?",
        answer:
          "System type (battery storage vs grid-tied or direct pump), mounting structure quality, cable distance to the load, and electrical protection devices all meaningfully affect total installed cost.",
      },
    ],
    internalLinks: [
      {
        label: "Solar Water Pumps Guide",
        to: "/blog/solar-water-pumps-cutting-irrigation-bills-to-zero",
        description: "Deep dive into surface vs submersible solar pump sizing.",
      },
      {
        label: "Solar Pumping Services",
        to: "/services?tab=solar",
        description: "Turnkey solar pump installations across West Bengal districts.",
      },
      {
        label: "Polyhouse & Protected Cultivation",
        to: "/services?tab=polyhouse",
        description: "Controlled-environment structures integrated with irrigation.",
      },
      {
        label: "Book a Farm Consultation",
        to: "/contact",
        description: "Speak with our engineers about solar, irrigation, or polyhouse planning.",
      },
    ],
  },

  45: {
    seoTitle: "Solar for Small Industries & MSMEs: Savings Without Subsidy",
    metaDescription:
      "Why MSMEs and factories do not get PM Surya Ghar subsidy—and how industrial tariffs, net metering, and potential tax depreciation drive rooftop solar economics.",
    keywords:
      "solar for MSME India, industrial rooftop solar West Bengal, factory solar without subsidy, accelerated depreciation solar",
    imgAlt: "Rooftop solar panels designed for small factories, workshops, cold stores, and MSMEs in West Bengal",
    additionalSection: `#### West Bengal industrial roof & DISCOM checklist
For workshops, rice mills, cold stores, and small factories across Paschim Bardhaman, Durgapur–Asansol, Hooghly, or Howrah:
- **Inspect tin-shed purlins and trusses:** Older industrial sheds may need structural assessment before mounting heavy solar arrays—especially for monsoon wind loads.
- **Check daytime load profile:** Facilities operating Monday–Saturday during daylight hours capture more direct self-consumption without needing large battery banks.
- **Verify current WBERC & DISCOM rules:** Confirm net-metering eligibility, contract demand rules, and any ceiling limits with WBSEDCL or CESC before ordering equipment.
- **Confirm tax treatment with your CA:** Depreciation rules and eligibility conditions should always be verified with a chartered accountant for your specific business entity.`,
    faqs: [
      {
        question: "Do factories and MSMEs qualify for PM Surya Ghar subsidy?",
        answer:
          "No. PM Surya Ghar is strictly for residential consumers and eligible housing societies (GHS/RWA). Commercial and industrial buyers evaluate solar on tariff savings, financing, and applicable tax treatment.",
      },
      {
        question: "Should an MSME confirm accelerated depreciation rules before buying?",
        answer:
          "Yes. Tax laws and eligibility conditions can change, so always verify current depreciation rules and your effective tax impact with a qualified chartered accountant.",
      },
      {
        question: "What is the main difference between CAPEX and OPEX solar models?",
        answer:
          "Under CAPEX, the business owns the plant, pays upfront (or via loan), and keeps all savings and any eligible tax benefits. Under OPEX/RESCO, a developer owns the plant and charges per unit consumed with lower upfront outlay.",
      },
    ],
    internalLinks: [
      {
        label: "Solar for Shops & Small Businesses",
        to: "/blog/rooftop-solar-for-shops-and-small-businesses",
        description: "Smaller commercial rooftop solar guide for shops and offices.",
      },
      {
        label: "Solar Payback Period Guide",
        to: "/blog/solar-payback-period-how-to-calculate-it",
        description: "Model conservative payback using your actual tariff and generation.",
      },
      {
        label: "Explore Our Solar Services",
        to: "/services?tab=pmsuryaghar",
        description: "Review our engineering, installation, and DISCOM workflow.",
      },
      {
        label: "Request an Industrial Assessment",
        to: "/contact",
        description: "Discuss roof load, tariff, and system sizing with our team.",
      },
    ],
  },

  46: {
    seoTitle: "How to Calculate Solar Payback Period (Formula & Worked Example)",
    metaDescription:
      "Use this step-by-step formula to calculate your rooftop solar payback period in India—net cost, generation, effective tariff, fixed charges, and financing.",
    keywords:
      "solar payback period formula, rooftop solar ROI India, calculate solar savings West Bengal, solar payback example",
    imgAlt: "Solar payback period calculation guide illustrating rooftop solar cost, savings, and break-even timeline",
    additionalSection: `#### Applying this formula to your West Bengal bill
To plug in accurate local numbers instead of generic averages:
- Check your **WBSEDCL or CESC bill** for total units consumed across the last 12 months—not just one peak summer month.
- Separate **variable energy charges** (which solar offsets) from **fixed/minimum charges** (which generally continue).
- If your roof has partial afternoon shade from nearby buildings or trees, reduce your planning estimate conservatively.
- Compare at least three itemised quotations with matching panel/inverter quality, mounting structure thickness, cabling, net meter, GST, and warranty terms.`,
    faqs: [
      {
        question: "What is the basic formula for solar payback period?",
        answer:
          "Simple payback (in years) equals net system cost (total installed cost minus applicable subsidy or tax benefit) divided by estimated annual electricity bill savings.",
      },
      {
        question: "Why should I not use the highest summer bill to calculate annual savings?",
        answer:
          "Summer bills reflect peak air-conditioning usage, while winter and monsoon consumption (and monsoon solar output) differ significantly. Using a full 12-month history gives a far more honest estimate.",
      },
      {
        question: "Should inverter replacement and cleaning be included in long-term planning?",
        answer:
          "Yes. Solar panels commonly carry long performance warranties, while inverters typically need replacement earlier in the system's life. Factoring in periodic cleaning and future inverter upkeep makes your estimate realistic.",
      },
    ],
    internalLinks: [
      {
        label: "1 kW vs 2 kW vs 3 kW Sizing Guide",
        to: "/blog/1-kw-vs-2-kw-vs-3-kw-a-real-west-bengal-family-s-decision-breakdown",
        description: "Pick the right residential capacity before calculating payback.",
      },
      {
        label: "JanSamarth Solar Loan Guide",
        to: "/blog/the-jansamarth-loan-nobody-talks-about-7-solar-loans-explained-simply",
        description: "Compare financed EMIs against monthly solar savings.",
      },
      {
        label: "PM Surya Ghar Solar Service",
        to: "/services?tab=pmsuryaghar",
        description: "Request an itemised quotation based on your real bill.",
      },
      {
        label: "Get a Custom Payback Check",
        to: "/contact",
        description: "Have our engineers review your last 12 months of bills.",
      },
    ],
  },
};
