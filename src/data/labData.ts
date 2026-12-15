export interface ResearchPillar {
  id: string;
  code: string;
  title: string;
  categoryLink: string;
  description: string;
  highlights: string[];
  accent: "cyan" | "emerald";
  iconName:
    | "Activity"
    | "Radar"
    | "Atom"
    | "Dna"
    | "FileCheck2";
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
  accent: "cyan" | "emerald";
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
    code: "DIV-01 // ONC",
    title: "Cancer Biology",
    categoryLink: "/services?category=Oncology+%26+Molecular+Biology",
    description:
      "Mechanistic oncology assays, 3D tumor spheroid viability screening, apoptosis kinetics, and translational biomarker validation.",
    highlights: ["IC50 & Apoptosis Assays", "Tumor Microenvironment", "Biomarker Panels"],
    accent: "cyan",
    iconName: "Activity",
  },
  {
    id: "flow-cytometry",
    code: "DIV-02 // FCM",
    title: "Flow Cytometry",
    categoryLink: "/services?category=Flow+Cytometry",
    description:
      "5-laser spectral immunophenotyping, ultra-pure aseptic FACS sorting, and custom multi-color panel engineering.",
    highlights: ["18-Color Immunophenotyping", ">98.5% Sort Purity", "FlowSOM / UMAP"],
    accent: "cyan",
    iconName: "Radar",
  },
  {
    id: "nanotechnology",
    code: "DIV-03 // NANO",
    title: "Nanotechnology & Chemistry",
    categoryLink: "/services?category=Nanotechnology+%26+Chemistry",
    description:
      "Targeted nanocarrier synthesis, LNP/polymeric drug delivery systems, and DLS/Zeta/FTIR analytical characterization.",
    highlights: ["LNP & PLGA Carriers", "DLS & Zeta Potential", "ATR-FTIR / HPLC"],
    accent: "emerald",
    iconName: "Atom",
  },
  {
    id: "molecular-biology",
    code: "DIV-04 // MOL",
    title: "Molecular Biology",
    categoryLink: "/services?category=Oncology+%26+Molecular+Biology",
    description:
      "MIQE-compliant RT-qPCR, CRISPR-Cas9 functional knockout validation, protein expression, and quantitative Western blotting.",
    highlights: ["TaqMan / SYBR qPCR", "CRISPR Validation", "Quantitative Blots"],
    accent: "emerald",
    iconName: "Dna",
  },
  {
    id: "manuscript-editing",
    code: "DIV-05 // PUB",
    title: "Manuscript Editing",
    categoryLink: "/services?category=Manuscript+Editing",
    description:
      "Domain-expert scientific editing, biostatistical verification, 600-DPI journal figure formatting, and peer-review readiness.",
    highlights: ["Q1 Journal Standards", "Statistical Audit", "600-DPI Figures"],
    accent: "cyan",
    iconName: "FileCheck2",
  },
];

export const LAB_METRICS: LabMetric[] = [
  {
    id: "cytometry-panels",
    code: "METRIC // FCM-18",
    value: "240+",
    unit: "Validated Panels",
    label: "Flow Cytometry Panels",
    detail: "Multi-laser spectral & conventional oncology gating templates",
  },
  {
    id: "manuscripts-edited",
    code: "METRIC // PUB-Q1",
    value: "1,480+",
    unit: "Manuscripts",
    label: "Peer-Reviewed Manuscripts Edited",
    detail: "Published across Nature, ACS Nano, Blood, and Cancer Research",
  },
  {
    id: "nano-formulations",
    code: "METRIC // NAN-EE",
    value: "390+",
    unit: "Formulations",
    label: "Nanomaterial Formulations",
    detail: "Lipid, polymeric, and inorganic targeted nanocarrier batches",
  },
  {
    id: "assay-accuracy",
    code: "METRIC // QC-CV",
    value: "99.4%",
    unit: "Reproducibility",
    label: "Assay Accuracy & Concordance",
    detail: "ISO/GLP-aligned intra-assay CV < 2.1% across core workflows",
  },
];

export const FEATURED_CAPABILITIES: FeaturedCapability[] = [
  {
    id: "spectral-cytometry",
    tag: "OPTICAL CYTO-PRECISION",
    title: "Multi-Laser Spectral Flow Cytometry & Single-Cell Sorting",
    description:
      "Our cytometry suite resolves overlapping fluorochrome emissions across five spatially separated lasers, enabling deep profiling of rare tumor-infiltrating lymphocytes and apoptotic sub-populations without compensation drift.",
    specs: [
      { label: "Laser Lines", value: "355 / 405 / 488 / 561 / 640 nm" },
      { label: "Detection Channels", value: "Up to 48 Spectral Detectors" },
      { label: "Sort Purity", value: "> 98.5% Viable Recovery" },
      { label: "Standard Output", value: "FCS 3.1 + FlowJo + UMAP" },
    ],
    accent: "cyan",
  },
  {
    id: "nano-chem-synthesis",
    tag: "NANOMEDICINE & ANALYTICAL CHEM",
    title: "Rational Nanocarrier Synthesis & Physicochemical Fingerprinting",
    description:
      "From microfluidic lipid nanoparticle assembly to surface-functionalized polymeric carriers, every formulation undergoes rigorous DLS sizing, Zeta potential stability testing, and ATR-FTIR chemical verification.",
    specs: [
      { label: "Size Range (DLS)", value: "0.3 nm – 10 µm (PDI < 0.15)" },
      { label: "Zeta Precision", value: "-200 mV to +200 mV" },
      { label: "Payload Assay", value: "RP-HPLC / UV-Vis EE%" },
      { label: "Sterility", value: "0.22 µm Filtration + Endotoxin QC" },
    ],
    accent: "emerald",
  },
  {
    id: "manuscript-acceleration",
    tag: "PUBLICATION EXCELLENCE",
    title: "End-to-End Scientific Manuscript & Statistical Readiness",
    description:
      "Bridge wet-lab discoveries to high-impact publication. PhD subject specialists audit experimental controls, statistical power, IUPAC/HGNC nomenclature, and reconstruct press-ready 600-DPI multi-panel figures.",
    specs: [
      { label: "Editorial Team", value: "PhD Chemists & Oncologists" },
      { label: "Figure Standard", value: "600 DPI TIFF / Vector EPS" },
      { label: "Statistical Audit", value: "R / GraphPad Prism Verified" },
      { label: "Turnaround", value: "4–6 Business Days" },
    ],
    accent: "cyan",
  },
];

export const LAB_INFRASTRUCTURE: LabInstrument[] = [
  {
    id: "inst-fcm-spectral",
    code: "INST-FCM-01",
    name: "5-Laser Spectral Analyzer & 4-Way Cell Sorter",
    suite: "Alpha Flow Cytometry Core",
    capabilities:
      "High-speed 70,000 events/sec acquisition, autofluorescence extraction, and BSL-2 enclosed sterile single-cell deposition into 96/384-well plates.",
    specs: ["5 Lasers (UV–Red)", "48 Detectors", "4-Way Droplet Sorting"],
  },
  {
    id: "inst-nano-dls",
    code: "INST-NAN-02",
    name: "DLS / Zeta Potential & Microfluidic Synthesizer",
    suite: "Alpha Nanogen Formulation Suite",
    capabilities:
      "Non-invasive 173° backscatter particle sizing coupled with precision laminar-flow microfluidic chips for reproducible LNP and PLGA encapsulation.",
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
    credentials: "Ph.D. Molecular Oncology (ETH Zurich) · Former Clinical Assay Fellow",
    division: "Cancer Biology & Flow Cytometry",
    focus:
      "Immune-checkpoint resistance mechanisms, high-dimensional TIL phenotyping, and 3D tumor organoid pharmacology.",
    publications: "64 peer-reviewed articles · 4,200+ citations",
  },
  {
    id: "dr-tariq-mansoor",
    name: "Dr. Tariq Mansoor, Ph.D.",
    role: "Director of Nanomedicine & Analytical Chemistry",
    credentials: "Ph.D. Polymer & Colloid Chemistry · MRSC Chartered Chemist",
    division: "Alpha Nanogen Lab",
    focus:
      "Stimuli-responsive polymeric nanocarriers, targeted siRNA lipid nanoparticles, and spectroscopic purity validation.",
    publications: "51 peer-reviewed articles · 9 nanotech patents",
  },
  {
    id: "dr-kenji-watanabe",
    name: "Dr. Kenji Watanabe, Ph.D.",
    role: "Head of Functional Genomics & Molecular Core",
    credentials: "Ph.D. Cellular & Molecular Biology · ASCP Cytometry Specialist",
    division: "Molecular Biology & FACS Core",
    focus:
      "CRISPR-Cas9 synthetic lethality screens, single-cell sorting pipelines, and kinase signaling quantification.",
    publications: "43 peer-reviewed articles · Editorial Board Member",
  },
  {
    id: "dr-claire-bennett",
    name: "Dr. Claire Bennett, Ph.D.",
    role: "Principal Scientific Editor & Biostatistics Lead",
    credentials: "Ph.D. Biochemistry & Biostatistics · ELS Certified Editor",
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

export const CONTACT_DEPARTMENTS = [
  {
    division: "Oncology & Molecular Assays",
    email: "assays@alphagenomic.org",
    responseSla: "< 12 Business Hours",
  },
  {
    division: "Flow Cytometry Core",
    email: "cytometry@alphagenomic.org",
    responseSla: "< 12 Business Hours",
  },
  {
    division: "Alpha Nanogen & Chemistry",
    email: "nanotech@alphagenomic.org",
    responseSla: "< 24 Business Hours",
  },
  {
    division: "Manuscript & Publication Desk",
    email: "editorial@alphagenomic.org",
    responseSla: "< 6 Business Hours",
  },
];
