export interface MachineSpec {
  sl: number;
  name: string;
  make: string;
  mode: string;
  axis: 3 | 4 | 5;
  bedSize: string;
  maxRpm: string;
  maxTorque: string;
  tools: number;
  slotId: string;
  highlights: string[];
}

export interface ComponentShowcaseItem {
  id: string;
  title: string;
  category:
    | "Aerospace Components"
    | "Precision CNC Machined Parts"
    | "Complex Metal Components"
    | "Automotive Components"
    | "Industrial Components"
    | "Custom Engineering Components"
    | "Precision Fixtures and Assemblies";
  process: string;
  description: string;
  slotId: string;
  featured?: boolean;
}

export interface CustomerItem {
  name: string;
  region?: string;
  logo: string;
  darkBg?: boolean;
}

export const COMPANY = {
  name: "RAINBOW PRECISION",
  tagline: "Advanced CNC Manufacturing & Precision Engineering",
  founder: "Srinivasa",
  founderRole: "Founder & CEO",
  phone: "+91 76766 72012",
  phoneHref: "tel:+917676672012",
  whatsappNumber: "917676672012",
  email: "precisionrainbow@gmail.com",
  emailHref: "mailto:precisionrainbow@gmail.com",
  addressLines: [
    "123/4, Balaji Nagar, 11th Cross,",
    "Thigalarapalya Main Road,",
    "Peenya 2nd Stage, Bengaluru – 560058,",
    "Karnataka, India",
  ],
  addressShort:
    "123/4, Balaji Nagar, 11th Cross, Thigalarapalya Main Road, Peenya 2nd Stage, Bengaluru – 560058",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=123%2F4%2C+Balaji+Nagar%2C+11th+Cross%2C+Thigalarapalya+Main+Road%2C+Peenya+2nd+Stage%2C+Bengaluru+560058",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Peenya%202nd%20Stage%2C%20Balaji%20Nagar%2C%20Bengaluru%20560058&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mission:
    "To serve our customers with innovative technology, superior quality, value and service while continuously developing employee skills, talents and innovative potential and maintaining high-quality machinery and equipment within our manufacturing facilities.",
  vision:
    "To become a globally recognized and accredited world-class manufacturer of precision components through a highly skilled and innovative team, delivering precision-engineered components just in time and at competitive prices.",
};

export const STATS = [
  {
    value: 12,
    suffix: "",
    label: "CNC Machining Centres",
    note: "3-axis, 4-axis & 5-axis in-house fleet",
    isTarget: false,
  },
  {
    value: 6,
    suffix: "",
    label: "Core Industries Served",
    note: "Aerospace, Auto, Automation, Defence, Electronics, Hydraulics",
    isTarget: false,
  },
  {
    value: 10,
    suffix: "+",
    label: "Active Customer Partners",
    note: "Documented OEM & Tier-II relationships",
    isTarget: false,
  },
  {
    value: 99,
    suffix: "%+",
    label: "Target Quality Score",
    note: "Internal target benchmark (alongside <100 PPM & >99% OTD goals)",
    isTarget: true,
  },
];

export const STRENGTHS = [
  {
    code: "Q",
    title: "Quality Management",
    summary:
      "Structured quality assurance integrated from raw-material receipt through final CMM and VMM verification.",
    points: [
      "Quality-focused manufacturing",
      "Culture of Zero Defects",
      "Effective quality plans across all products",
      "100% product compliance focus",
      "Target quality score maintained above 99%",
    ],
  },
  {
    code: "E",
    title: "Manufacturing Excellence",
    summary:
      "Disciplined CNC shop-floor operations focused on repeatability, lean execution, and delivery reliability.",
    points: [
      "Ethical manufacturing practices",
      "Continuous improvement initiatives",
      "Compliance with system & customer requirements",
      "Lean manufacturing & customer cost reduction",
      "Target <100 PPM defect rate & >99% on-time delivery",
    ],
  },
  {
    code: "C",
    title: "Engineering Capabilities",
    summary:
      "Dedicated CAM and manufacturing engineering support bridging customer drawings and shop-floor execution.",
    points: [
      "Design for Manufacturability (DFM)",
      "3D process design & drafting",
      "Custom jigs and fixtures design",
      "Mastercam & SolidWorks CAM programming",
      "Advanced manufacturing simulation & MDM",
    ],
  },
  {
    code: "N",
    title: "Network & Support",
    summary:
      "Approved vendor sourcing and trusted external partners extending in-house CNC machining capacity.",
    points: [
      "Robust supply chain management",
      "Approved raw material vendor network",
      "Outsourced EDM & specialty processing support",
      "Continuous improvement in resource utilization",
      "Domestic & export Incoterm logistics support",
    ],
  },
];

export const MANUFACTURING_PROCESSES = [
  {
    id: "5-axis",
    name: "5-Axis CNC Machining",
    status: "At Facility",
    inHouse: true,
    slotId: "cap-multi-axis-cnc",
    detail:
      "Simultaneous and indexed multi-axis milling on HURCO VC500i (15,000 RPM, 40 tools) and TWIN HORN VC850 UMC-MILL centres for complex aerospace contours and multi-face geometries.",
  },
  {
    id: "4-axis",
    name: "4-Axis CNC Machining",
    status: "At Facility",
    inHouse: true,
    slotId: "infra-4axis",
    detail:
      "Three TWIN HORN VC650 4-axis machining centres (650 × 550 × 510 mm) built for multi-face brackets, rotary-indexed bores, and cross-ported manifolds.",
  },
  {
    id: "3-axis",
    name: "3-Axis CNC Machining",
    status: "At Facility",
    inHouse: true,
    slotId: "cap-aluminium-components",
    detail:
      "Seven YANTRANG VMC-MILL centres spanning up to 1550 × 750 × 750 mm bed capacity for structural plates, fixtures, heatsinks, and scalable batch runs.",
  },
  {
    id: "turning",
    name: "CNC Turning",
    status: "At Facility",
    inHouse: true,
    slotId: "cap-cylindrical-components",
    detail:
      "Precision rotational turning for stepped mounting rings, flanged housings, concentric sleeves, and repeatable batch bushings.",
  },
  {
    id: "engineering",
    name: "Precision Engineering & Engraving",
    status: "At Facility",
    inHouse: true,
    slotId: "about-engineering-workspace",
    detail:
      "DFM review, custom jigs and fixtures design, in-house technical engraving, and CMM/VMM dimensional verification per customer drawings.",
  },
  {
    id: "cam",
    name: "CAM Programming & Outsourced EDM",
    status: "Active + Network",
    inHouse: true,
    slotId: "about-cad-programming",
    detail:
      "Mastercam and SolidWorks CAM programming & simulation in-house (CATIA & DPD/MBD in pipeline), complemented by vetted external EDM service providers.",
  },
];

export const MACHINES: MachineSpec[] = [
  {
    sl: 1,
    name: "HURCO VC500i",
    make: "HURCO",
    mode: "UMC-MILL",
    axis: 5,
    bedSize: "550 × 550 × 500",
    maxRpm: "15,000",
    maxTorque: "130",
    tools: 40,
    slotId: "infra-5axis",
    highlights: [
      "Flagship 5-axis UMC-MILL platform with 15,000 RPM spindle",
      "Torque rating 130 with 40-tool automatic tool changer",
      "Built for complex contoured aerospace parts and single-setup multi-face jobs",
    ],
  },
  {
    sl: 2,
    name: "TWIN HORN VC850",
    make: "TWIN HORN",
    mode: "UMC-MILL",
    axis: 5,
    bedSize: "500 × 500 × 510",
    maxRpm: "12,000",
    maxTorque: "121",
    tools: 30,
    slotId: "infra-5axis",
    highlights: [
      "5-axis UMC-MILL platform with 12,000 RPM spindle",
      "Torque rating 121 and 30-tool magazine",
      "Supports compound angular features and reduced fixture changeover",
    ],
  },
  {
    sl: 3,
    name: "YANTRANG VC1350",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "1550 × 750 × 750",
    maxRpm: "10,000",
    maxTorque: "121",
    tools: 30,
    slotId: "infra-factory-interior",
    highlights: [
      "Largest bed envelope in the facility (1550 × 750 × 750 mm)",
      "10,000 RPM spindle, torque rating 121, 30-tool capacity",
      "Engineered for long structural plates, large rings, and tooling bases",
    ],
  },
  {
    sl: 4,
    name: "TWIN HORN VC650",
    make: "TWIN HORN",
    mode: "VMC-MILL",
    axis: 4,
    bedSize: "650 × 550 × 510",
    maxRpm: "10,000",
    maxTorque: "121",
    tools: 30,
    slotId: "infra-4axis",
    highlights: [
      "Unit 1 of 3 identical 4-axis TWIN HORN VC650 centres",
      "650 × 550 × 510 mm envelope with 30-tool magazine",
    ],
  },
  {
    sl: 5,
    name: "TWIN HORN VC650",
    make: "TWIN HORN",
    mode: "VMC-MILL",
    axis: 4,
    bedSize: "650 × 550 × 510",
    maxRpm: "10,000",
    maxTorque: "121",
    tools: 30,
    slotId: "infra-4axis",
    highlights: [
      "Unit 2 of 3 identical 4-axis TWIN HORN VC650 centres",
      "Parallel production scheduling & rapid batch turnaround",
    ],
  },
  {
    sl: 6,
    name: "TWIN HORN VC650",
    make: "TWIN HORN",
    mode: "VMC-MILL",
    axis: 4,
    bedSize: "650 × 550 × 510",
    maxRpm: "10,000",
    maxTorque: "121",
    tools: 30,
    slotId: "infra-4axis",
    highlights: [
      "Unit 3 of 3 identical 4-axis TWIN HORN VC650 centres",
      "Seamless CAM & fixture transferability across all three VC650 units",
    ],
  },
  {
    sl: 7,
    name: "YANTRANG VC850",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "850 × 600 × 550",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-factory-interior",
    highlights: [
      "Unit 1 of 2 YANTRANG VC850 3-axis machining centres",
      "850 × 600 × 550 mm table for housings, manifolds, and plates",
    ],
  },
  {
    sl: 8,
    name: "YANTRANG VC850",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "850 × 600 × 550",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-factory-interior",
    highlights: [
      "Unit 2 of 2 YANTRANG VC850 3-axis machining centres",
      "24-tool magazine, 10,000 RPM spindle, torque rating 119",
    ],
  },
  {
    sl: 9,
    name: "YANTRANG VC500",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "550 × 500 × 510",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-turning",
    highlights: [
      "Unit 1 of 4 YANTRANG VC500 compact high-rigidity VMC centres",
      "550 × 500 × 510 mm bed size, 10,000 RPM, 24 tools",
    ],
  },
  {
    sl: 10,
    name: "YANTRANG VC500",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "550 × 500 × 510",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-turning",
    highlights: ["Unit 2 of 4 YANTRANG VC500 centres for scalable batch repeatability"],
  },
  {
    sl: 11,
    name: "YANTRANG VC500",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "550 × 500 × 510",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-turning",
    highlights: ["Unit 3 of 4 YANTRANG VC500 centres supporting electronics & auto parts"],
  },
  {
    sl: 12,
    name: "YANTRANG VC500",
    make: "YANTRANG",
    mode: "VMC-MILL",
    axis: 3,
    bedSize: "550 × 500 × 510",
    maxRpm: "10,000",
    maxTorque: "119",
    tools: 24,
    slotId: "infra-turning",
    highlights: ["Unit 4 of 4 YANTRANG VC500 centres for rapid prototyping & batch runs"],
  },
];

export const MACHINE_MODELS_SUMMARY = [
  {
    model: "HURCO VC500i",
    make: "HURCO",
    count: 1,
    axis: "5-Axis UMC-MILL",
    bed: "550 × 550 × 500 mm",
    rpm: "15,000 RPM",
    torque: "130",
    tools: "40 tools",
    slotId: "infra-5axis",
  },
  {
    model: "TWIN HORN VC850",
    make: "TWIN HORN",
    count: 1,
    axis: "5-Axis UMC-MILL",
    bed: "500 × 500 × 510 mm",
    rpm: "12,000 RPM",
    torque: "121",
    tools: "30 tools",
    slotId: "infra-5axis",
  },
  {
    model: "YANTRANG VC1350",
    make: "YANTRANG",
    count: 1,
    axis: "3-Axis VMC-MILL",
    bed: "1550 × 750 × 750 mm",
    rpm: "10,000 RPM",
    torque: "121",
    tools: "30 tools",
    slotId: "infra-factory-interior",
  },
  {
    model: "TWIN HORN VC650",
    make: "TWIN HORN",
    count: 3,
    axis: "4-Axis VMC-MILL",
    bed: "650 × 550 × 510 mm",
    rpm: "10,000 RPM",
    torque: "121",
    tools: "30 tools",
    slotId: "infra-4axis",
  },
  {
    model: "YANTRANG VC850",
    make: "YANTRANG",
    count: 2,
    axis: "3-Axis VMC-MILL",
    bed: "850 × 600 × 550 mm",
    rpm: "10,000 RPM",
    torque: "119",
    tools: "24 tools",
    slotId: "infra-factory-interior",
  },
  {
    model: "YANTRANG VC500",
    make: "YANTRANG",
    count: 4,
    axis: "3-Axis VMC-MILL",
    bed: "550 × 500 × 510 mm",
    rpm: "10,000 RPM",
    torque: "119",
    tools: "24 tools",
    slotId: "infra-turning",
  },
];

export const COMPONENTS: ComponentShowcaseItem[] = [
  {
    id: "aerospace-structural",
    title: "Complex Aerospace Machined Components",
    category: "Aerospace Components",
    process: "5-Axis Simultaneous CNC Milling",
    description:
      "Multi-axis contoured structural components manufactured strictly per customer aerospace drawings.",
    slotId: "proj-aerospace",
    featured: true,
  },
  {
    id: "aluminium-precision",
    title: "Precision Aluminium CNC Components",
    category: "Precision CNC Machined Parts",
    process: "High-Speed 3-Axis & 4-Axis Milling",
    description:
      "Lightweight pocketed structural housings and plates machined with clean surface continuity.",
    slotId: "cap-aluminium-components",
    featured: true,
  },
  {
    id: "complex-metal-structure",
    title: "Complex CNC Machined Metal Structure",
    category: "Complex Metal Components",
    process: "4-Axis & 5-Axis Multi-Face Machining",
    description:
      "Multi-datum metal frames and housings requiring compound angular indexing and cross-drilled ports.",
    slotId: "proj-structure",
    featured: true,
  },
  {
    id: "automotive-hardware",
    title: "Automotive Precision Metal Components",
    category: "Automotive Components",
    process: "CNC Turning & Multi-Axis VMC",
    description:
      "Repeatable production batches of precision housings, flanged mounts, and turned cylindrical pins.",
    slotId: "proj-automotive",
    featured: true,
  },
  {
    id: "industrial-manifolds",
    title: "Precision Industrial Components",
    category: "Industrial Components",
    process: "3-Axis / 4-Axis Milling & Boring",
    description:
      "Custom industrial housings, manifold blocks, and mounting brackets produced to drawing.",
    slotId: "proj-industrial",
  },
  {
    id: "cylindrical-turned",
    title: "Precision Machined Cylindrical Components",
    category: "Custom Engineering Components",
    process: "CNC Turning & Outsourced EDM",
    description:
      "Concentric stepped mounting rings, flanged collars, and slotted sleeves.",
    slotId: "cap-cylindrical-components",
  },
  {
    id: "fixture-assemblies",
    title: "Precision Fixtures & Tooling Assemblies",
    category: "Precision Fixtures and Assemblies",
    process: "3-Axis Large-Bed & 4-Axis Milling",
    description:
      "Custom jigs, fixtures, and locating assembly plates supporting repeatable production lines.",
    slotId: "proj-fixture",
  },
  {
    id: "engineering-closeup",
    title: "Custom Engineering Component Close-Up",
    category: "Custom Engineering Components",
    process: "5-Axis Contouring & Engraving",
    description:
      "Custom-engineered geometries combining fine chamfer transitions and serialized part engraving.",
    slotId: "proj-closeup",
  },
];

export const INDUSTRIES = [
  {
    id: "aerospace",
    title: "Aerospace",
    subtitle: "Precision-Engineered Components for Tier-II Partners",
    description:
      "Precision-engineered components and multi-axis machining solutions supporting aerospace manufacturing applications, built strictly to customer drawings with CMM and VMM inspection.",
    applications: [
      "Contoured impellers and multi-axis structural brackets",
      "Stepped mounting rings and optical instrument flanges",
      "Lightweight pocketed structural plates and housings",
    ],
    capabilities: [
      "5-Axis Machining (HURCO VC500i, TWIN HORN VC850)",
      "Large-bed 3-axis machining up to 1550 × 750 × 750 mm",
      "Mastercam & SolidWorks CAM engineering with CMM/VMM verification",
    ],
    slotId: "ind-aerospace",
    accent: "Aerospace Focus",
  },
  {
    id: "automobile",
    title: "Automobile",
    subtitle: "Repeatable Batch Precision for Automotive Engineering",
    description:
      "Precision machined metal components supporting automotive engineering and production requirements across dedicated 3-axis, 4-axis, and CNC turning centres.",
    applications: [
      "Flanged cylindrical housings and bearing mounts",
      "Precision turned pins, sleeves, and bushings",
      "Custom powertrain & chassis mounting brackets",
    ],
    capabilities: [
      "Multi-machine YANTRANG VC500 & TWIN HORN VC650 fleet",
      "In-house CNC turning and multi-face boring",
      "DFM support aimed at lean cycle-time and cost efficiency",
    ],
    slotId: "ind-automotive",
    accent: "Batch Consistency",
  },
  {
    id: "automation",
    title: "Automation",
    subtitle: "Custom Tooling, Fixtures & Actuator Components",
    description:
      "Machined components, custom jigs and fixtures, and manufacturing engineering support for industrial automation systems and assembly lines.",
    applications: [
      "Precision fixture plates with integrated locating features",
      "Actuator housings and robotic end-effector brackets",
      "Custom jigs, gauges, and modular tooling bases",
    ],
    capabilities: [
      "Dedicated Jigs & Fixtures design & machining",
      "4-Axis indexed machining on TWIN HORN VC650 centres",
      "3D process design, drafting, and rapid prototyping",
    ],
    slotId: "ind-automation",
    accent: "Tooling & Fixtures",
  },
  {
    id: "defence",
    title: "Defence",
    subtitle: "Documented Defence-Grade Machining Discipline",
    description:
      "Precision manufacturing solutions supporting documented defence-related manufacturing requirements, executed strictly per customer drawings and quality plans.",
    applications: [
      "Rugged optical and electro-optical instrument rings & housings",
      "High-rigidity structural brackets and precision mounting frames",
      "Complex multi-plane sculpted metal assemblies",
    ],
    capabilities: [
      "Strict adherence to customer drawing (DWG) & quality plans",
      "CMM, VMM, and skilled engineer verification",
      "Approved vendor raw-material sourcing & controlled shop floor",
    ],
    slotId: "ind-defence",
    accent: "Quality Discipline",
  },
  {
    id: "electronics",
    title: "Electronics",
    subtitle: "Thermal Management & Precision Enclosures",
    description:
      "Precision-engineered aluminium and copper components for electronics, thermal dissipation modules, and industrial enclosures.",
    applications: [
      "Tight-pitch finned heatsinks and thermal cold plates",
      "Pocketed electronic housings and mounting frames",
      "Copper split collars and specialized hardware",
    ],
    capabilities: [
      "High-speed 15,000 RPM spindle milling for clean fin geometry",
      "Outsourced Wire-EDM via vetted partners for split profiles",
      "In-house precision part engraving and serial marking",
    ],
    slotId: "ind-electronics",
    accent: "Thermal Precision",
  },
  {
    id: "hydraulics",
    title: "Hydraulics",
    subtitle: "Cross-Ported Manifolds & Fluid-Power Housings",
    description:
      "Machined metal components for hydraulic systems and fluid-power applications requiring accurate bore concentricity and multi-face port alignment.",
    applications: [
      "Eccentric and cross-ported hydraulic housings",
      "Flanged manifold blocks and multi-bolt mounting brackets",
      "High-precision cylindrical sleeves and valve bodies",
    ],
    capabilities: [
      "4-Axis and 5-Axis multi-face indexing for port intersection",
      "Bore & profile verification via CMM and VMM metrology",
      "Clean, inspection-verified component delivery",
    ],
    slotId: "ind-hydraulics",
    accent: "Port Alignment",
  },
];

export const CUSTOMERS: CustomerItem[] = [
  { name: "Titan Engineering Automation Ltd.", logo: "/images/customers/titan-engineering.webp" },
  { name: "Southern Electronics", logo: "/images/customers/southern-electronics.webp" },
  { name: "TONBO Imaging", logo: "/images/customers/tonbo-imaging.webp" },
  { name: "Dynamatic Technologies Ltd.", logo: "/images/customers/dynamatic-technologies.webp" },
  { name: "JLK Automation Ltd.", logo: "/images/customers/jlk-automation.webp" },
  { name: "JRVD Defspace", logo: "/images/customers/jrvd-defspace.webp" },
  { name: "GEOMIQ India", logo: "/images/customers/geomiq-india.webp", darkBg: true },
  { name: "Xometry", region: "USA, Europe & Singapore", logo: "/images/customers/xometry.webp" },
  { name: "Vibrant Engineering Solutions", logo: "/images/customers/vibrant-engineering.webp" },
  { name: "TATA Advanced Systems Ltd.", logo: "/images/customers/tata-advanced-systems.webp" },
  { name: "Millworks India", logo: "/images/customers/millworks-india.webp" },
  { name: "ASM Technologies Ltd.", logo: "/images/customers/asm-technologies.webp" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Capabilities", href: "/capabilities/" },
  { label: "Industries", href: "/industries/" },
  { label: "Infrastructure", href: "/infrastructure/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact", href: "/contact/" },
];
