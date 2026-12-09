export interface AcademicProfile {
  name: string;
  handle: string;
  url: string;
  roleEn: string;
  roleId: string;
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  typeEn: string;
  typeId: string;
  statusEn: string;
  statusId: string;
  doi?: string;
  url: string;
  summaryEn: string;
  summaryId: string;
  tags: string[];
  bibtex?: string;
}

export interface BlogArticleItem {
  title: string;
  platform: 'DEV Community' | 'Medium';
  date: string;
  url: string;
  summaryEn: string;
  summaryId: string;
  tags: string[];
}

export const academicProfiles: AcademicProfile[] = [
  {
    name: 'ORCID',
    handle: '0009-0009-5828-0221',
    url: 'https://orcid.org/0009-0009-5828-0221',
    roleEn: 'Verified Researcher ID',
    roleId: 'ID Peneliti Terverifikasi',
  },
  {
    name: 'Google Scholar',
    handle: 'Wisnu Alfian Nur Ashar',
    url: 'https://scholar.google.com/citations?user=ygk5XD8AAAAJ',
    roleEn: 'Academic Citations Index',
    roleId: 'Indeks Sitasi Akademik',
  },
  {
    name: 'Zenodo (CERN)',
    handle: 'WANAR Research',
    url: 'https://zenodo.org/communities/wanar-research',
    roleEn: 'Open-Access Preprints & DOIs',
    roleId: 'Preprint Open-Access & DOI',
  },
  {
    name: 'SSRN (Elsevier)',
    handle: 'Author ID 14232828',
    url: 'https://papers.ssrn.com/Sol3/Cf_Dev/AbsByAuth.cfm?per_id=14232828',
    roleEn: 'Computer Science & Security Preprints',
    roleId: 'Preprint Ilmu Komputer & Keamanan',
  },
  {
    name: 'DEV Community',
    handle: '@wi5nuu',
    url: 'https://dev.to/wi5nuu',
    roleEn: 'Engineering & Security Deep-Dives',
    roleId: 'Artikel Teknis & Keamanan',
  },
  {
    name: 'Medium',
    handle: '@wisnualfiannurashar',
    url: 'https://medium.com/@wisnualfiannurashar',
    roleEn: 'Adversarial ML & Systems Writing',
    roleId: 'Tulisan ML & Arsitektur Sistem',
  },
  {
    name: 'Hacker News',
    handle: 'wi5nuu',
    url: 'https://news.ycombinator.com/user?id=wi5nuu',
    roleEn: 'Technical Discussions',
    roleId: 'Diskusi Teknis',
  },
];

export const publications: PublicationItem[] = [
  {
    title: 'ColonyAI: Automated Microbiology Plate Colony Counting with Five-Class YOLOv8 Artifact Rejection, GUM Measurement Uncertainty, and SHA-256 Hash-Chained ISO 17025 Audit Trails',
    venue: 'Zenodo (WANAR Research) · Submitted to JOSS (ISSN 2475-9066)',
    year: '2026',
    typeEn: 'Full Technical Paper (6 pp.) & JOSS Submission',
    typeId: 'Full Technical Paper (6 hal.) & Submission JOSS',
    statusEn: 'Published Preprint · Under JOSS Review',
    statusId: 'Preprint Terbit · Review JOSS',
    doi: '10.5281/zenodo.24919094',
    url: 'https://doi.org/10.5281/zenodo.24919094',
    summaryEn: 'End-to-end automated microbiology plate counting platform (41,270 LOC, 56,124 annotations) achieving 94.1% mAP@0.5 at 42 ms CPU latency and 92.5% reduction in inter-analyst variability with GUM uncertainty (k=2) and SHA-256 hash-chained ISO 17025 audit trails.',
    summaryId: 'Platform penghitungan koloni mikrobiologi otomatis (41.270 LOC, 56.124 anotasi) dengan 94,1% mAP@0.5, latensi CPU 42 ms, reduksi variabilitas antar-analis 92,5%, ketidakpastian GUM (k=2), dan jejak audit SHA-256 ISO 17025.',
    tags: ['YOLOv8', 'Computer Vision', 'ISO 17025', 'GUM Uncertainty', 'JOSS'],
    bibtex: `@misc{ashar2026colonyai,\n  author = {Ashar, Wisnu Alfian Nur},\n  title = {ColonyAI: Automated Microbiology Plate Colony Counting with Five-Class YOLOv8 Artifact Rejection, GUM Measurement Uncertainty, and SHA-256 Hash-Chained ISO 17025 Audit Trails},\n  year = {2026},\n  publisher = {Zenodo},\n  doi = {10.5281/zenodo.24919094}\n}`,
  },
  {
    title: 'Silent Failures and Build-Pipeline Exposure in Production Open-Source Software: An Empirical Root-Cause Taxonomy and Deterministic Guardrail Reference Across OWASP, NASA, Microsoft, Hugging Face, and Google',
    venue: 'SSRN (Elsevier) — Cybersecurity, Privacy & Networks / Software Engineering',
    year: '2026',
    typeEn: 'Empirical Security Research Paper (6 pp.)',
    typeId: 'Paper Riset Keamanan Empiris (6 hal.)',
    statusEn: 'Submitted to SSRN',
    statusId: 'Tersubmit di SSRN',
    url: 'https://papers.ssrn.com/Sol3/Cf_Dev/AbsByAuth.cfm?per_id=14232828',
    summaryEn: 'Empirical root-cause analysis of six maintainer-confirmed defects across OWASP, NASA, Microsoft, Hugging Face, and Google—including a High-severity CI/CD symlink traversal vulnerability (CWE-59/CWE-538) in OWASP/CheatSheetSeries—synthesized into a six-pattern deterministic guardrail reference.',
    summaryId: 'Analisis akar masalah empiris atas enam temuan terkonfirmasi maintainer di OWASP, NASA, Microsoft, Hugging Face, dan Google—termasuk kerentanan CI/CD symlink traversal (CWE-59/CWE-538) di OWASP/CheatSheetSeries—dirangkum menjadi referensi enam pola guardrail deterministik.',
    tags: ['Supply-Chain Security', 'CI/CD', 'CWE-59', 'OWASP Hall of Fame', 'Empirical SE'],
  },
  {
    title: 'JERICHO: A Defense-in-Depth, Rules-of-Engagement-Governed Architecture for Continuous Security Monitoring with Human-in-the-Loop Triage and Guarded AI-Agent Access',
    venue: 'Zenodo (WANAR Research)',
    year: '2026',
    typeEn: 'Technical Preprint (5 pp., IEEE Format)',
    typeId: 'Preprint Teknis (5 hal., Format IEEE)',
    statusEn: 'Published · Indexed in OpenAIRE',
    statusId: 'Terbit · Terindeks OpenAIRE',
    doi: '10.5281/zenodo.24918274',
    url: 'https://doi.org/10.5281/zenodo.24918274',
    summaryEn: 'Formal threat model, four safety invariants, and empirical verification of JERICHO (38,072 LOC, 335 automated tests) combining a zero-DB-access Rust/Tokio engine, Laravel 13 ScopeGuard API, mandatory human-in-the-loop PDF reporting gate, and a 15-tool guarded MCP bridge.',
    summaryId: 'Threat model formal, empat invarian keamanan, dan verifikasi empiris JERICHO (38.072 LOC, 335 tes otomatis) yang memadukan engine Rust/Tokio tanpa akses DB langsung, API ScopeGuard Laravel 13, gerbang laporan PDF human-in-the-loop, dan bridge MCP 15-tool.',
    tags: ['Continuous Security Monitoring', 'Rust', 'Laravel 13', 'Human-in-the-Loop', 'MCP'],
    bibtex: `@misc{ashar2026jerichopaper,\n  author = {Ashar, Wisnu Alfian Nur},\n  title = {JERICHO: A Defense-in-Depth, Rules-of-Engagement-Governed Architecture for Continuous Security Monitoring with Human-in-the-Loop Triage and Guarded AI-Agent Access},\n  year = {2026},\n  publisher = {Zenodo},\n  doi = {10.5281/zenodo.24918274}\n}`,
  },
  {
    title: 'JERICHO: RoE-Governed Continuous Security Monitoring Platform (Version 1.0.0)',
    venue: 'Zenodo (WANAR Research)',
    year: '2026',
    typeEn: 'Open-Source Software Artifact (MIT License)',
    typeId: 'Artefak Software Open-Source (Lisensi MIT)',
    statusEn: 'Published · Indexed in OpenAIRE',
    statusId: 'Terbit · Terindeks OpenAIRE',
    doi: '10.5281/zenodo.24913901',
    url: 'https://doi.org/10.5281/zenodo.24913901',
    summaryEn: 'Permanent, sanitized MIT-licensed v1.0.0 software release archive of JERICHO containing the 8-crate Rust/Tokio workspace, Laravel 13 API, Vue 3 bilingual SOC dashboard, Node.js MCP bridge, and 20 technical specification documents.',
    summaryId: 'Arsip rilis permanen v1.0.0 JERICHO berlisensi MIT yang berisi workspace Rust/Tokio 8-crate, API Laravel 13, dasbor SOC dwibahasa Vue 3, bridge MCP Node.js, dan 20 dokumen spesifikasi teknis.',
    tags: ['Software Artifact', 'MIT License', 'Rust', 'Vue 3', 'Docker'],
    bibtex: `@software{ashar2026jerichosoftware,\n  author = {Ashar, Wisnu Alfian Nur},\n  title = {JERICHO: RoE-Governed Continuous Security Monitoring Platform},\n  version = {1.0.0},\n  year = {2026},\n  publisher = {Zenodo},\n  doi = {10.5281/zenodo.24913901}\n}`,
  },
  {
    title: 'Practical Guardrails for Agentic AI and Model Context Protocol (MCP) Servers in Production: Architectural Patterns from JERICHO and WANAR AI',
    venue: 'Zenodo (WANAR Research)',
    year: '2026',
    typeEn: 'Technical Preprint (4 pp., IEEE Format)',
    typeId: 'Preprint Teknis (4 hal., Format IEEE)',
    statusEn: 'Published · Indexed in OpenAIRE',
    statusId: 'Terbit · Terindeks OpenAIRE',
    doi: '10.5281/zenodo.24918650',
    url: 'https://doi.org/10.5281/zenodo.24918650',
    summaryEn: 'Introduces the Three-Tier MCP Privilege Model, formal capability-gating invariants, SSRF guards, and WebAuthn passkey governance derived from JERICHO and WANAR AI (99,705 LOC, 24 LLM providers), mapped to OWASP Top 10 for LLM/Agentic AI and NIST AI RMF 1.0.',
    summaryId: 'Memperkenalkan Model Hak Akses MCP 3-Tingkat, invarian pembatasan kapabilitas formal, guard SSRF, dan tata kelola passkey WebAuthn dari JERICHO dan WANAR AI (99.705 LOC, 24 provider LLM), dipetakan ke OWASP LLM/Agentic AI dan NIST AI RMF 1.0.',
    tags: ['Agentic AI', 'MCP', 'OWASP LLM', 'NIST AI RMF', 'SSRF Guard'],
    bibtex: `@misc{ashar2026mcpguardrails,\n  author = {Ashar, Wisnu Alfian Nur},\n  title = {Practical Guardrails for Agentic AI and Model Context Protocol (MCP) Servers in Production: Architectural Patterns from JERICHO and WANAR AI},\n  year = {2026},\n  publisher = {Zenodo},\n  doi = {10.5281/zenodo.24918650}\n}`,
  },
  {
    title: 'CogniMail: Evidence-Gated Three-Way Machine Learning Fusion and Adversarial Evasion Detection for Self-Hosted Anti-Phishing Email Security',
    venue: 'SSRN (Elsevier) — Artificial Intelligence / Cybersecurity, Privacy & Networks',
    year: '2026',
    typeEn: 'Technical Preprint (4 pp., IEEE Format)',
    typeId: 'Preprint Teknis (4 hal., Format IEEE)',
    statusEn: 'Submitted to SSRN',
    statusId: 'Tersubmit di SSRN',
    url: 'https://papers.ssrn.com/Sol3/Cf_Dev/AbsByAuth.cfm?per_id=14232828',
    summaryEn: 'Evidence-gated 50/25/25 weighted decision fusion (XGBoost + Isolation Forest/One-Class SVM + SpamAssassin) paired with 7-vector Unicode/IDN/HTML/RTL evasion detection, XAI attributions, and zero-trust 3-tier RBAC across 35,847 LOC and 108 Pytest tests.',
    summaryId: 'Fusi keputusan terbobot 50/25/25 berbasis bukti (XGBoost + Isolation Forest/One-Class SVM + SpamAssassin) dipadukan deteksi evasion 7-vektor Unicode/IDN/HTML/RTL, XAI, dan RBAC 3-tingkat (35.847 LOC, 108 tes Pytest).',
    tags: ['Anti-Phishing', 'XGBoost', 'Anomaly Detection', 'Adversarial Evasion', 'XAI'],
  },
  {
    title: 'TruthLayer: A Privacy-First Browser Architecture for Automated Dark Pattern Detection, Tracker Auditing, and Digital Consumer Protection',
    venue: 'Zenodo (WANAR Research)',
    year: '2026',
    typeEn: 'Interdisciplinary Preprint (4 pp.)',
    typeId: 'Preprint Interdisipliner (4 hal.)',
    statusEn: 'Published on Zenodo',
    statusId: 'Terbit di Zenodo',
    url: 'https://zenodo.org/communities/wanar-research',
    summaryEn: 'Privacy-first Chrome Manifest V3 extension (activeTab-only), Express + Claude AI intent classifier, and Next.js 15 transparency portal mapping 8 dark-pattern tactics to EU DSA Art. 25, FTC guidance, and Indonesia UU PDP No. 27/2022.',
    summaryId: 'Ekstensi Chrome Manifest V3 berbasis privasi (activeTab-only), klasifikasi intensi Express + Claude AI, dan portal transparansi Next.js 15 yang memetakan 8 taktik dark pattern ke EU DSA Art. 25, FTC, dan UU PDP No. 27/2022.',
    tags: ['Dark Patterns', 'Privacy-by-Design', 'EU DSA', 'UU PDP', 'Chrome MV3'],
  },
];

export const blogArticles: BlogArticleItem[] = [
  {
    title: 'How a 2-Line `cp -r` in GitHub Actions Can Leak Runner Secrets via Symlinks (Lessons from OWASP CheatSheetSeries)',
    platform: 'DEV Community',
    date: 'Dec 2026',
    url: 'https://dev.to/wi5nuu',
    summaryEn: 'Deep dive into CWE-59/CWE-538 symlink traversal in static-site CI pipelines and a 12-line copy-paste GitHub Actions guardrail.',
    summaryId: 'Bedah mendalam kerentanan symlink traversal CWE-59/CWE-538 pada pipeline CI situs statis beserta guardrail GitHub Actions 12 baris siap pakai.',
    tags: ['cybersecurity', 'githubactions', 'devops', 'opensource'],
  },
  {
    title: 'Stop Trusting System Prompts: A 3-Tier Privilege Model for Securing MCP Servers & AI Agents in Production',
    platform: 'DEV Community',
    date: 'Dec 2026',
    url: 'https://dev.to/wi5nuu',
    summaryEn: 'Shifting Agentic AI and MCP security from probabilistic prompts into deterministic server-side middleware using real patterns from JERICHO and WANAR AI.',
    summaryId: 'Memindahkan keamanan Agentic AI dan MCP dari prompt probabilistik ke middleware server deterministik berdasarkan pola nyata JERICHO dan WANAR AI.',
    tags: ['ai', 'cybersecurity', 'mcp', 'architecture'],
  },
  {
    title: 'Beyond Bounding Boxes: Building ISO 17025-Ready Computer Vision with 5-Class YOLOv8, GUM Uncertainty & SHA-256 Audit Chains',
    platform: 'DEV Community',
    date: 'Dec 2026',
    url: 'https://dev.to/wi5nuu',
    summaryEn: 'How ColonyAI bridges the gap between object detection demos and accredited laboratory metrology with artifact rejection and cryptographic audit logs.',
    summaryId: 'Bagaimana ColonyAI menjembatani demo object detection menjadi sistem metrologi laboratorium terakreditasi dengan penolakan artefak dan log audit kriptografis.',
    tags: ['machinelearning', 'computervision', 'python', 'security'],
  },
  {
    title: 'Why My Security Scanner Has Zero Database Access: Designing a One-Way Rust + Laravel 13 Architecture for Production Monitoring',
    platform: 'DEV Community',
    date: 'Dec 2026',
    url: 'https://dev.to/wi5nuu',
    summaryEn: 'Defense-in-depth separation between an 8-crate Rust/Tokio scanner and a Laravel 13 ingestion API with dry_run defaults and human-in-the-loop reporting.',
    summaryId: 'Pemisahan defense-in-depth antara scanner Rust/Tokio 8-crate dan API ingesti Laravel 13 dengan default dry_run dan pelaporan human-in-the-loop.',
    tags: ['rust', 'laravel', 'cybersecurity', 'architecture'],
  },
  {
    title: 'Why Single-Model Phishing Detectors Fail: Designing a 50/25/25 Evidence-Gated ML Fusion Engine & 7-Vector Unicode Evasion Guard',
    platform: 'Medium',
    date: 'Dec 2026',
    url: 'https://medium.com/@wisnualfiannurashar',
    summaryEn: 'Exclusive engineering breakdown of CogniMail: fusing XGBoost, Isolation Forest, One-Class SVM, and SpamAssassin with MIN_EVIDENCE=2 gating and 7 Unicode evasion checks.',
    summaryId: 'Bedah eksklusif arsitektur CogniMail: menggabungkan XGBoost, Isolation Forest, One-Class SVM, dan SpamAssassin dengan gate MIN_EVIDENCE=2 dan 7 detektor evasion Unicode.',
    tags: ['Cybersecurity', 'Machine Learning', 'Email Security', 'Python'],
  },
];
