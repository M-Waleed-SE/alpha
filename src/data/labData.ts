export interface ResearchPillar {
  id: string;
  code: string;
  title: string;
  categoryLink: string;
  description: string;
  highlights: string[];
  accent: "teal" | "emerald";
  iconName: "Activity" | "Radar" | "Atom" | "Dna" | "FileCheck2";
}

export interface LabMetric {
  id: string;
  code: string;
  value: string;
  unit: string;
  label: string;
  detail: string;
}

export interface FeaturedCapability {
  id: string;
  tag: string;
  title: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  accent: "teal" | "emerald";
  imageSrc: string;
  imageAlt: string;
}

export interface LabInstrument {
  id: string;
  code: string;
  name: string;
  suite: string;
  capabilities: string;
  specs: string[];
}

export interface AdvisoryMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  division: string;
  focus: string;
  publications: string;
}

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: "cancer-biology",
    code: "ONC-01",
    title: "Cancer Biology & Oncology Assays",
    categoryLink: "/services?category=Oncology+%26+Molecular+Biology",
    description:
      "Mechanistic oncology assays, 3D tumor spheroid viability screening, apoptosis kinetics, and translational biomarker validation.",
    highlights: ["IC50 & Apoptosis Assays", "Tumor Microenvironment", "Biomarker Panels"],
    accent: "teal",
    iconName: "Activity",
  },
  {
    id: "flow-cytometry",
    code: "FCM-02",
    title: "Analytical Flow Cytometry",
    categoryLink: "/services?category=Flow+Cytometry",
    description:
      "Multi-laser spectral immunophenotyping, ultra-pure aseptic FACS sorting, and custom multi-color panel engineering.",
    highlights: ["18-Color Immunophenotyping", ">98.5% Sort Purity", "FlowSOM / UMAP"],
    accent: "teal",
    iconName: "Radar",
  },
  {
    id: "nanotechnology",
    code: "NAN-03",
    title: "Nanotechnology & Analytical Chemistry",
    categoryLink: "/services?category=Nanotechnology+%26+Chemistry",
    description:
      "Targeted nanocarrier synthesis, LNP/polymeric drug delivery systems, and DLS, Zeta potential, HPLC, and FTIR characterization.",
    highlights: ["LNP & PLGA Carriers", "DLS & Zeta Potential", "ATR-FTIR / RP-HPLC"],
    accent: "emerald",
    iconName: "Atom",
  },
  {
    id: "molecular-biology",
    code: "MOL-04",
    title: "Molecular Biology Core",
    categoryLink: "/services?category=Oncology+%26+Molecular+Biology",
    description:
      "MIQE-compliant RT-qPCR, CRISPR-Cas9 functional knockout validation, protein expression, and quantitative Western blotting.",
    highlights: ["TaqMan / SYBR qPCR", "CRISPR Validation", "Quantitative Blots"],
    accent: "emerald",
    iconName: "Dna",
  },
  {
    id: "manuscript-editing",
    code: "PUB-05",
    title: "Scientific Manuscript Editing",
    categoryLink: "/services?category=Manuscript+Editing",
    description:
      "PhD-level biological and chemical manuscript editing, biostatistical verification, 600-DPI journal figure formatting, and submission support.",
    highlights: ["Q1 Journal Standards", "Statistical Audit", "600-DPI Figures"],
    accent: "teal",
    iconName: "FileCheck2",
  },
];

export const LAB_METRICS: LabMetric[] = [
  {
    id: "cytometry-panels",
    code: "FCM-18",
    value: "240+",
    unit: "Validated Panels",
    label: "Flow Cytometry Panels",
    detail: "Multi-laser spectral & conventional oncology gating templates",
  },
  {
    id: "manuscripts-edited",
    code: "PUB-Q1",
    value: "1,480+",
    unit: "Manuscripts",
    label: "Peer-Reviewed Manuscripts Edited",
    detail: "Published across Nature, ACS Nano, Blood, and Cancer Research",
  },
  {
    id: "nano-formulations",
    code: "NAN-EE",
    value: "390+",
    unit: "Formulations",
    label: "Nanomaterial Formulations",
    detail: "Lipid, polymeric, and inorganic targeted nanocarrier batches",
  },
  {
    id: "assay-accuracy",
    code: "QC-ISO",
    value: "99.4%",
    unit: "Reproducibility",
    label: "Assay Accuracy & Concordance",
    detail: "ISO/GLP-aligned intra-assay CV < 2.1% across core workflows",
  },
];

export const FEATURED_CAPABILITIES: FeaturedCapability[] = [
  {
    id: "spectral-cytometry",
    tag: "Flow Cytometry Suite",
    title: "Multi-Laser Spectral Flow Cytometry & Cell Sorting",
    description:
      "Our clinical cytometry suite resolves overlapping fluorochrome emissions across five spatially separated lasers, enabling deep profiling of tumor-infiltrating lymphocytes and apoptotic sub-populations with minimal spectral spillover.",
    specs: [
      { label: "Laser Lines", value: "355 / 405 / 488 / 561 / 640 nm" },
      { label: "Detection Channels", value: "Up to 48 Spectral Detectors" },
      { label: "Sort Purity", value: "> 98.5% Viable Recovery" },
      { label: "Standard Output", value: "FCS 3.1 + FlowJo + UMAP" },
    ],
    accent: "teal",
    imageSrc: "/images/cytometry-instruments.jpg",
    imageAlt: "Flow cytometry and optical microscopy bench in clinical laboratory",
  },
  {
    id: "nano-chem-synthesis",
    tag: "Analytical Chemistry & Nanotech",
    title: "Nanocarrier Synthesis & Physicochemical Characterization",
    description:
      "From microfluidic lipid nanoparticle assembly to surface-functionalized polymeric carriers, every chemical batch undergoes calibrated DLS sizing, Zeta potential testing, RP-HPLC quantification, and ATR-FTIR verification.",
    specs: [
      { label: "Size Range (DLS)", value: "0.3 nm – 10 µm (PDI < 0.15)" },
      { label: "Zeta Precision", value: "-200 mV to +200 mV" },
      { label: "Payload Assay", value: "RP-HPLC / UV-Vis EE%" },
      { label: "Sterility", value: "0.22 µm Filtration + Endotoxin QC" },
    ],
    accent: "emerald",
    imageSrc: "/images/nanotech-spectroscopy.jpg",
    imageAlt: "Analytical chemistry spectroscopy and nanoparticle vials on lab bench",
  },
  {
    id: "manuscript-acceleration",
    tag: "Publication & Biostatistics",
    title: "Scientific Manuscript Editing & Statistical Verification",
    description:
      "Translate wet-lab chemical and biological findings into clear, reviewer-ready manuscripts. PhD domain editors verify experimental controls, IUPAC/HGNC nomenclature, statistical tests, and reconstruct 600-DPI multi-panel figures.",
    specs: [
      { label: "Editorial Team", value: "PhD Chemists & Oncologists" },
      { label: "Figure Standard", value: "600 DPI TIFF / Vector EPS" },
      { label: "Statistical Audit", value: "R / GraphPad Prism Verified" },
      { label: "Turnaround", value: "4–6 Business Days" },
    ],
    accent: "teal",
    imageSrc: "/images/hero-chemistry-lab.jpg",
    imageAlt: "Analytical chemistry laboratory glassware and HPLC bench",
  },
];

export const LAB_INFRASTRUCTURE: LabInstrument[] = [
  {
    id: "inst-fcm-spectral",
    code: "INST-FCM-01",
    name: "5-Laser Spectral Analyzer & 4-Way Cell Sorter",
    suite: "Flow Cytometry Core",
    capabilities:
      "High-speed 70,000 events/sec acquisition, autofluorescence extraction, and BSL-2 enclosed sterile single-cell sorting into 96/384-well plates.",
    specs: ["5 Lasers (UV–Red)", "48 Detectors", "4-Way Droplet Sorting"],
  },
  {
    id: "inst-nano-dls",
    code: "INST-NAN-02",
    name: "DLS / Zeta Potential & Microfluidic Synthesizer",
    suite: "Alpha Nanogen Formulation Suite",
    capabilities:
      "Non-invasive 173° backscatter particle sizing coupled with laminar-flow microfluidic mixing for reproducible LNP and PLGA nanoparticle synthesis.",
    specs: ["173° Backscatter DLS", "Electrophoretic Zeta", "PDI < 0.12 Control"],
  },
  {
    id: "inst-chem-spectro",
    code: "INST-CHM-03",
    name: "ATR-FTIR, RP-HPLC-DAD & UV-Vis-NIR Bench",
    suite: "Analytical Chemistry Wing",
    capabilities:
      "Quantitative API encapsulation profiling, drug release kinetics, functional group verification, and polymer-ligand conjugation purity testing.",
    specs: ["4000–400 cm⁻¹ FTIR", "Photodiode Array HPLC", "0.1 nm UV-Vis Resolution"],
  },
  {
    id: "inst-mol-qpcr",
    code: "INST-MOL-04",
    name: "384-Well Real-Time PCR & Multiplex Bio-Imager",
    suite: "Molecular Oncology & Genomics Lab",
    capabilities:
      "High-throughput TaqMan/SYBR gene expression quantification, CRISPR indel validation, and dual-channel near-infrared quantitative Western blot imaging.",
    specs: ["384-Well Thermal Block", "6-Channel Multiplex", "NIR Quantitative Imaging"],
  },
];

export const ADVISORY_BOARD: AdvisoryMember[] = [
  {
    id: "dr-elena-rostova",
    name: "Dr. Elena Rostova, Ph.D.",
    role: "Chief Scientific Officer & Oncology Lead",
    credentials: "Ph.D. Molecular Oncology · Former Clinical Assay Fellow",
    division: "Cancer Biology & Flow Cytometry",
    focus:
      "Immune-checkpoint resistance mechanisms, high-dimensional TIL phenotyping, and 3D tumor organoid pharmacology.",
    publications: "64 peer-reviewed articles · 4,200+ citations",
  },
  {
    id: "dr-tariq-mansoor",
    name: "Dr. Tariq Mansoor, Ph.D.",
    role: "Director of Nanomedicine & Analytical Chemistry",
    credentials: "Ph.D. Polymer & Colloid Chemistry · Chartered Chemist",
    division: "Alpha Nanogen Lab",
    focus:
      "Stimuli-responsive polymeric nanocarriers, targeted siRNA lipid nanoparticles, and spectroscopic purity validation.",
    publications: "51 peer-reviewed articles · 9 nanotech patents",
  },
  {
    id: "dr-kenji-watanabe",
    name: "Dr. Kenji Watanabe, Ph.D.",
    role: "Head of Functional Genomics & Molecular Core",
    credentials: "Ph.D. Cellular & Molecular Biology · Cytometry Specialist",
    division: "Molecular Biology & FACS Core",
    focus:
      "CRISPR-Cas9 synthetic lethality screens, single-cell sorting pipelines, and kinase signaling quantification.",
    publications: "43 peer-reviewed articles · Editorial Board Member",
  },
  {
    id: "dr-claire-bennett",
    name: "Dr. Claire Bennett, Ph.D.",
    role: "Principal Scientific Editor & Biostatistics Lead",
    credentials: "Ph.D. Biochemistry & Biostatistics · Certified Scientific Editor",
    division: "Biological Manuscript Editing",
    focus:
      "High-impact Q1 journal submission strategy, biostatistical reproducibility audits, and publication graphics compliance.",
    publications: "1,400+ edited manuscripts across Nature, Cell & ACS",
  },
];

export const COMPLIANCE_STANDARDS = [
  "ISO 9001:2015 Research QA",
  "GLP-Aligned Wet-Lab SOPs",
  "BSL-2 Biosafety Certified",
  "MIQE & MIFlowCyt Compliant",
];

export const LAB_LOCATION = {
  facilityName: "AlphaGenomic Research Institute & Analytical Lab",
  street: "Plot 14-B, Bio-Sciences & Analytical Complex, Sector H-8/2",
  cityRegion: "Islamabad 44000, Pakistan",
  phone: "+92 (51) 844-0192",
  email: "info@alphagenomic.site",
  domain: "alphagenomic.site",
  hoursWeekday: "Mon–Fri: 09:00 – 17:30 PKT (Wet-Lab & Sample Intake)",
  hoursSaturday: "Sat: 09:00 – 14:00 PKT (Scheduled Flow Cytometry Sorts)",
};

export const CONTACT_DEPARTMENTS = [
  {
    division: "Oncology & Molecular Assays",
    email: "info@alphagenomic.site",
    responseSla: "< 12 Business Hours",
  },
  {
    division: "Flow Cytometry Core",
    email: "info@alphagenomic.site",
    responseSla: "< 12 Business Hours",
  },
  {
    division: "Analytical Chemistry & Nanotech",
    email: "info@alphagenomic.site",
    responseSla: "< 24 Business Hours",
  },
  {
    division: "Manuscript & Publication Desk",
    email: "info@alphagenomic.site",
    responseSla: "< 6 Business Hours",
  },
];
