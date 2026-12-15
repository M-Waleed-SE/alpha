export type ServiceCategory =
  | "Oncology & Molecular Biology"
  | "Flow Cytometry"
  | "Nanotechnology & Chemistry"
  | "Manuscript Editing";

export interface LabService {
  id: string;
  code: string;
  title: string;
  category: ServiceCategory;
  subdomain: string;
  summary: string;
  methodology: string;
  turnaround: string;
  sampleRequirement: string;
  deliverables: string[];
  accent: "cyan" | "emerald";
}

export const SERVICE_CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Oncology & Molecular Biology",
  "Flow Cytometry",
  "Nanotechnology & Chemistry",
  "Manuscript Editing",
];

export const LAB_SERVICES: LabService[] = [
  {
    id: "oncology-cytotoxicity-apoptosis",
    code: "AG-ONC-101",
    title: "Cancer Cell Viability, Apoptosis & Drug IC50 Profiling",
    category: "Oncology & Molecular Biology",
    subdomain: "Cancer Research & Assay Development",
    summary:
      "High-precision dose-response cytotoxicity screening, Annexin V/PI apoptosis kinetics, and cell-cycle arrest profiling across 2D monolayers and 3D tumor spheroids.",
    methodology:
      "Multi-point 96/384-well luminescence viability (CellTiter-Glo), caspase-3/7 activation kinetics, and dual-stain Annexin V-FITC / Propidium Iodide flow readout.",
    turnaround: "5–7 Business Days",
    sampleRequirement: "Test compounds (≥ 5 mg) or authenticated tumor cell lines",
    deliverables: [
      "4-parameter logistic IC50 / EC50 dose-response curves",
      "Early vs. late apoptotic quadrant percentage matrices",
      "Publication-grade GraphPad / Prism raw datasets & QC report",
    ],
    accent: "cyan",
  },
  {
    id: "oncology-biomarker-discovery",
    code: "AG-ONC-104",
    title: "Oncology Biomarker Discovery & Pathway Validation",
    category: "Oncology & Molecular Biology",
    subdomain: "Cancer Research & Assay Development",
    summary:
      "Quantitative validation of tumor suppressor pathways, checkpoint ligand expression (PD-L1/CTLA-4), and circulating genomic markers in preclinical cohorts.",
    methodology:
      "Multiplex immunoassay validation paired with targeted RT-qPCR panels and phospho-protein immunoblotting under GLP-aligned SOPs.",
    turnaround: "10–14 Business Days",
    sampleRequirement: "FFPE slides, cryopreserved PBMCs, or cell lysates",
    deliverables: [
      "Differential biomarker fold-change heatmap & ROC curves",
      "Normalized Ct expression & densitometry quantification",
      "Methods section draft formatted for oncology journals",
    ],
    accent: "emerald",
  },
  {
    id: "flow-immunophenotyping",
    code: "AG-FCM-201",
    title: "High-Dimensional 18-Color Immunophenotyping",
    category: "Flow Cytometry",
    subdomain: "Advanced Flow Cytometry",
    summary:
      "Deep immune-subset profiling of TILs, T-cell exhaustion phenotypes, CAR-T persistence, and myeloid suppressor populations with zero spectral spillover ambiguity.",
    methodology:
      "5-laser spectral & conventional flow acquisition (355 nm, 405 nm, 488 nm, 561 nm, 640 nm) with automated FMO gating and FlowSOM dimensionality reduction.",
    turnaround: "3–5 Business Days",
    sampleRequirement: "Fresh whole blood, PBMCs, or dissociated tumor tissue",
    deliverables: [
      "Compensated FCS 3.1 raw files + FlowJo workspace",
      "Hierarchical gating strategy & UMAP/t-SNE cluster plots",
      "Absolute cell counts and MFI statistical summary table",
    ],
    accent: "cyan",
  },
  {
    id: "flow-cell-sorting-panel",
    code: "AG-FCM-208",
    title: "Aseptic FACS Cell Sorting & Custom Panel Design",
    category: "Flow Cytometry",
    subdomain: "Advanced Flow Cytometry",
    summary:
      "Ultra-pure (>98.5%) sterile sorting of rare cancer stem cell clones or single-cell index sorting into 96/384-well plates for downstream scRNA-seq.",
    methodology:
      "4-way electrostatic droplet sorting under biosafety containment with custom fluorochrome-to-antigen brightness index optimization.",
    turnaround: "2–4 Business Days",
    sampleRequirement: "Single-cell suspension (≥ 2 × 10⁶ cells/mL)",
    deliverables: [
      "Post-sort purity verification plot (>98% target)",
      "Viable sorted fractions in sterile media or lysis buffer",
      "Validated fluorochrome panel & spillover matrix blueprint",
    ],
    accent: "emerald",
  },
  {
    id: "molbio-qpcr-crispr",
    code: "AG-MOL-302",
    title: "Quantitative RT-qPCR & CRISPR-Cas9 Knockdown Screening",
    category: "Oncology & Molecular Biology",
    subdomain: "Molecular Biology",
    summary:
      "Targeted gene expression profiling, sgRNA lentiviral editing verification, and off-target indel quantification for functional genomics studies.",
    methodology:
      "SYBR Green / TaqMan hydrolysis probe qPCR in technical triplicates paired with T7E1/Sanger deconvolution and ICE editing efficiency scoring.",
    turnaround: "7–10 Business Days",
    sampleRequirement: "Total RNA (≥ 500 ng), gDNA, or target gene accession list",
    deliverables: [
      "MIQE-compliant ΔΔCt fold-change and melt-curve QC plots",
      "CRISPR indel spectrum & knockout efficiency report",
      "Validated primer/sgRNA sequences and amplification efficiencies",
    ],
    accent: "cyan",
  },
  {
    id: "molbio-western-protein",
    code: "AG-MOL-309",
    title: "Recombinant Protein Expression & Quantitative Western Blotting",
    category: "Oncology & Molecular Biology",
    subdomain: "Molecular Biology",
    summary:
      "Multiplex fluorescent and chemiluminescent immunoblotting for signaling cascade phosphorylation, total protein normalization, and affinity purification.",
    methodology:
      "SDS-PAGE separation, low-fluorescence PVDF transfer, dual-channel NIR detection, and housekeeping/total-protein densitometry normalization.",
    turnaround: "5–8 Business Days",
    sampleRequirement: "Clarified cell/tissue lysates (≥ 100 µg total protein)",
    deliverables: [
      "Uncropped full-membrane high-DPI blots (journal compliant)",
      "Normalized band intensity ratios & replicate bar charts",
      "Antibody dilution & blocking optimization protocol log",
    ],
    accent: "emerald",
  },
  {
    id: "nano-synthesis-drug-delivery",
    code: "AG-NAN-401",
    title: "Targeted Nanoparticle Synthesis & Drug-Delivery Carriers",
    category: "Nanotechnology & Chemistry",
    subdomain: "Nanotechnology & Applied Chemistry",
    summary:
      "Precision formulation of lipid nanoparticles (LNPs), polymeric PLGA/PEG micelles, and ligand-conjugated gold/silica nanocarriers for tumor-targeted payload delivery.",
    methodology:
      "Microfluidic hydrodynamic focusing, nanoprecipitation, and carbodiimide surface bioconjugation with controlled encapsulation efficiency (EE%) optimization.",
    turnaround: "10–15 Business Days",
    sampleRequirement: "Active pharmaceutical payload (API) or targeting ligand specs",
    deliverables: [
      "Synthesized sterile nanoparticle batch (mg–g pilot scale)",
      "Encapsulation efficiency (HPLC/UV-Vis) & 72h release kinetics",
      "Batch synthesis SOP & colloidal stability profile (4°C / 37°C)",
    ],
    accent: "emerald",
  },
  {
    id: "nano-spectroscopy-char",
    code: "AG-NAN-407",
    title: "DLS, Zeta Potential, FTIR & UV-Vis Nanomaterial Characterization",
    category: "Nanotechnology & Chemistry",
    subdomain: "Nanotechnology & Applied Chemistry",
    summary:
      "Comprehensive physicochemical fingerprinting of hydrodynamic diameter, polydispersity index (PDI), surface charge, and chemical functional group bonding.",
    methodology:
      "Dynamic Light Scattering (DLS) at 173° backscatter, electrophoretic mobility Zeta analysis, ATR-FTIR spectroscopy, and high-resolution UV-Vis-NIR absorbance.",
    turnaround: "3–5 Business Days",
    sampleRequirement: "Colloidal dispersion (1.5 mL) or lyophilized powder (≥ 10 mg)",
    deliverables: [
      "Z-average diameter, PDI, and Zeta potential distribution curves",
      "Annotated ATR-FTIR transmittance & UV-Vis spectral overlays",
      "Certificate of Analytical Characterization (CoA)",
    ],
    accent: "cyan",
  },
  {
    id: "manuscript-peer-review-editing",
    code: "AG-PUB-501",
    title: "Scientific Manuscript Editing & Peer-Review Readiness",
    category: "Manuscript Editing",
    subdomain: "Biological & Scientific Manuscript Editing",
    summary:
      "PhD-level structural editing of oncology, molecular chemistry, and nanomedicine manuscripts to eliminate reviewer ambiguity and elevate clarity for Q1 journals.",
    methodology:
      "Two-stage domain-expert review covering experimental logic, nomenclature precision (IUPAC/HGNC), statistical rigor checks, and native academic prose refinement.",
    turnaround: "4–6 Business Days",
    sampleRequirement: "Draft manuscript (.docx/.tex), figures, and target journal",
    deliverables: [
      "Tracked-changes & clean publication-ready manuscript",
      "Simulated peer-review critique & rebuttal matrix",
      "Journal-formatted cover letter and highlights",
    ],
    accent: "cyan",
  },
  {
    id: "manuscript-stats-figures",
    code: "AG-PUB-506",
    title: "Statistical Validation, 600-DPI Figure Formatting & Submission Support",
    category: "Manuscript Editing",
    subdomain: "Biological & Scientific Manuscript Editing",
    summary:
      "End-to-end biostatistical verification (ANOVA, Kaplan-Meier, multiparametric flow plots) and vector/TIFF figure reconstruction meeting Nature, Science, and ACS specs.",
    methodology:
      "Independent R/GraphPad statistical audit, colorblind-safe Okabe-Ito palettes, and CMYK/RGB 600-DPI multi-panel figure assembly.",
    turnaround: "3–5 Business Days",
    sampleRequirement: "Raw spreadsheets, FCS/Prism plots, and journal author guidelines",
    deliverables: [
      "Re-verified statistical p-values, confidence intervals & methods text",
      "Press-ready 600-DPI TIFF / EPS / SVG multi-panel figures",
      "Complete submission package & metadata compliance checklist",
    ],
    accent: "emerald",
  },
];
