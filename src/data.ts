/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Project,
  ExperienceItem,
  EducationItem,
  SkillGroup,
  Certificate,
  HackathonItem,
} from './types';

export const PERSONAL_DETAILS = {
  name: 'Mayank Kumar',
  roleLine: 'Machine Learning · Agentic AI · Python',
  title: 'AI & ML Engineer',
  location: 'Hisar, Haryana, India',
  email: 'mayankjaint48@gmail.com',
  phone: '+91-9466909442',
  github: 'https://github.com/MayankJaint/',
  linkedin: 'https://www.linkedin.com/in/mayankkumariitg/',
  resume: '/assets/aistudio/Mayank_3e1438f5.pdf',
  hackathonArchiveUrl:
    'https://drive.google.com/drive/folders/1Oh06edhcpRzZ7gNNaZvn_MmYZZ_kg3at?usp=sharing',
  bio: 'AI/ML practitioner with hands-on experience in Python, machine learning, graph databases, and backend development. Experienced in building data ingestion workflows, Neo4j graph infrastructure, and deploying services with FastAPI alongside PyTorch, LangGraph RAG architectures, federated learning, and GNN workflows.',
  shortBio:
    'Building Neo4j graph intelligence, LangGraph multimodal RAG agents, and privacy-preserving federated medical AI with Python and FastAPI.',
};

export const PROJECTS: Project[] = [
  {
    id: 'atmograph',
    num: '01',
    title: 'AtmoGraph',
    subtitle: 'Supply Chain Ripple Effect Predictor',
    category: 'Graph Neural Networks & Neo4j',
    filterKey: 'graph',
    year: '2026',
    technologies: ['Python', 'Neo4j', 'Cypher', 'FastAPI', 'PyTorch Geometric', 'OECD ICIO', 'React', 'D3.js'],
    description:
      'Graph-based supply chain intelligence platform modeling interconnected countries, industries, maritime ports, and shipping routes in Neo4j to trace and predict multi-hop disruption propagation.',
    architectureSummary:
      'Validated ingestion pipeline loads OECD-inspired country-industry schemas into Neo4j, exposing FastAPI endpoints and a PyTorch Geometric HeteroConv surrogate GNN over 5 node types and 7 relation types.',
    githubUrl: 'https://github.com/Cherryblossomgauri/AtmoGraph_Ripple_Effect',
    imageUrl: '/src/assets/images/project_atmograph_amber_1796114080521.jpg',
    imageAlt:
      'Global supply chain graph network visualization showing warm white and orange-amber nodes, trade arcs, and ripple propagation rings on obsidian canvas',
    metrics: [
      { label: 'Node Entities', value: '78' },
      { label: 'Edge Relations', value: '7 Types' },
      { label: 'Propagation Hops', value: '3-Stage' },
    ],
    extendedDetails: [
      'Designed the Neo4j graph schema connecting Country, Industry, Port, ShippingRoute, and Disruption nodes via HAS_INDUSTRY, SUPPLIES, USES_PORT, LOCATED_IN, FROM_PORT, TO_PORT, and AFFECTS edges.',
      'Built deterministic CSV generation, schema validation, and idempotent MERGE-based Neo4j loading scripts backed by Python ingestion pipelines.',
      'Deployed a FastAPI service layer querying Neo4j with Cypher to serve topology and disruption state to a React + D3.js visualization client.',
      'Structured heterogeneous graph preprocessing with PyTorch Geometric HeteroData and GraphConv layers to predict 0–1 downstream impact scores across ports, industries, and countries.',
    ],
  },
  {
    id: 'omnibrain',
    num: '02',
    title: 'OmniBrain',
    subtitle: 'Agentic Multimodal RAG Orchestrator',
    category: 'Agentic AI & Multimodal RAG',
    filterKey: 'agentic',
    year: '2026',
    technologies: ['Python', 'LangGraph', 'Qdrant', 'FastAPI', 'Groq', 'VLM', 'NeMo Guardrails', 'Langfuse'],
    description:
      'Supervisor-orchestrated multi-agent RAG system built for complex financial documents such as 10-K filings and earnings decks—combining semantic search, visual chart parsing, and text-to-SQL into cited outputs.',
    architectureSummary:
      'A stateful LangGraph supervisor inspects query modality and routes across Search, Vision, and SQL specialist agents before merging cited evidence through NeMo Guardrails and Langfuse scoring.',
    githubUrl: 'https://github.com/Adityacoderrrr/omnibrain',
    imageUrl: '/src/assets/images/project_omnibrain_amber_1796114080641.jpg',
    imageAlt:
      'Isometric multi-agent orchestration diagram routing white and orange-amber pathways across layered financial charts and structured tables',
    metrics: [
      { label: 'Specialist Agents', value: '3 Nodes' },
      { label: 'Safety Rails', value: '5 Policies' },
      { label: 'Vector Store', value: 'Qdrant' },
    ],
    extendedDetails: [
      'Implemented supervisor-pattern LangGraph orchestration with persistent shared state, checkpointing, and reducer synthesis across heterogeneous data modalities.',
      'Combined CLIP-based visual retrieval in Qdrant with Vision-Language Model table/chart extraction so embedded figures and scanned exhibits remain queryable.',
      'Paired an explicit semantic schema layer with Text-to-SQL execution to bridge enterprise schema complexity and mitigate silent SQL hallucinations.',
      'Integrated NeMo Guardrails runtime policies and Langfuse trace observability to verify quantitative citations against source page cells and database rows.',
    ],
  },
  {
    id: 'fedmed',
    num: '03',
    title: 'FedMed',
    subtitle: 'Cross-Silo Federated Learning Engine',
    category: 'Privacy-Preserving Medical AI',
    filterKey: 'federated',
    year: '2026',
    technologies: ['PyTorch', 'MONAI', 'Flower', 'TenSEAL', '3D U-Net', 'BraTS MRI', 'React'],
    description:
      'Cross-silo federated learning platform enabling multiple hospitals to collaboratively train a 3D brain tumor segmentation model on BraTS MRI volumes while raw patient scans stay strictly inside local nodes.',
    architectureSummary:
      'Decentralized hospital silos train local MONAI 3D U-Net models on 3D NIfTI volumes, encrypt weight updates using TenSEAL CKKS homomorphic encryption, and aggregate globally via Flower.',
    githubUrl: 'https://github.com/ishitaswarnkar1804/FedMed',
    imageUrl: '/src/assets/images/project_fedmed_amber_1796114081389.jpg',
    imageAlt:
      'Volumetric 3D brain MRI wireframe with orange-amber tumor segmentation region linked to three encrypted hospital silo rings',
    metrics: [
      { label: 'Model Architecture', value: '3D U-Net' },
      { label: 'Encryption', value: 'CKKS FHE' },
      { label: 'Evaluation', value: 'Dice / IoU' },
    ],
    extendedDetails: [
      'Contributed to BraTS 3D NIfTI MRI dataset preparation, per-hospital silo partitioning, and PyTorch DataLoader pipelines isolating scans and tumor masks per institution.',
      'Supported volumetric 3D brain tumor segmentation workflows built on MONAI and PyTorch, tracked with Dice Score, IoU, Precision, Recall, and validation loss.',
      'Coordinated decentralized multi-hospital training rounds using Flower (flwr) without centralizing sensitive patient-level medical imaging.',
      'Secured model weight updates during global aggregation using TenSEAL homomorphic encryption so the central server never inspects plaintext parameters.',
    ],
  },
  {
    id: 'co2-predictor',
    num: '04',
    title: 'CO2 Emission Predictor',
    subtitle: 'Interactive Vehicle Emissions Analytics',
    category: 'Predictive ML & Streamlit',
    filterKey: 'analytics',
    year: '2025',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas', 'Plotly', 'Seaborn', 'Streamlit'],
    description:
      'Modular Streamlit analytics application combining animated exploratory data analysis across 7+ vehicle classes with real-time Random Forest CO2 emission inference from engine size, fuel type, and vehicle class.',
    architectureSummary:
      'Cleanly decouples configuration orchestration, feature engineering, pickled Random Forest & Linear Regression inference, and interactive Plotly/Streamlit UI modules.',
    githubUrl: 'https://github.com/MayankJaint/CO2-Prediction-Model-Data-Analytics',
    liveUrl: 'https://co2-predictor-mayank.streamlit.app/',
    imageUrl: '/src/assets/images/project_co2_amber_1796114081163.jpg',
    imageAlt:
      'Aerodynamic wireframe vehicle silhouette overlaid with glowing white and orange-amber regression curves and analytical coordinate grid',
    metrics: [
      { label: 'Vehicle Classes', value: '7+ Tiers' },
      { label: 'Fuel Types', value: '5 Codes' },
      { label: 'Deployment', value: 'Live App' },
    ],
    extendedDetails: [
      'Conducted exploratory data analysis across 7+ vehicle classes and 5 fuel categories (X, Z, D, E, N) using animated Plotly scatter plots, Matplotlib, and Seaborn.',
      'Engineered modular preprocessing and inference pipelines separating path config, data preparation, and serialized Random Forest / Linear Regression models.',
      'Built an interactive Streamlit prediction form generating instant g/km CO2 emission estimates from user-selected powertrain specifications.',
      'Deployed live on Streamlit Community Cloud with clean logging, reproducible requirements, and structured module separation.',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'infotact',
    role: 'Data Science Intern',
    company: 'Infotact Solutions',
    period: 'Nov 2026 – Present',
    projectTag: 'AtmoGraph Project',
    highlights: [
      'Identified and explored real-world economic and supply chain datasets, including OECD ICIO.',
      'Developed Python-based data ingestion workflows and built a Neo4j graph database representing country-industry relationships.',
      'Developed and deployed backend services using FastAPI while advancing graph data preprocessing for GNN development.',
    ],
  },
  {
    id: 'axlero',
    role: 'Data Science Intern',
    company: 'Axlero Innovative Solutions',
    period: 'Jul 2026 – Sep 2026',
    projectTag: 'FedMed & OmniBrain',
    highlights: [
      'Contributed to MRI dataset preparation and management for FedMed, a privacy-preserving federated learning project.',
      'Worked on data workflows for medical imaging and 3D brain tumor segmentation alongside project tasks involving OmniBrain and RAG systems.',
    ],
  },
];

export const TECHNICAL_SKILLS: SkillGroup[] = [
  { category: 'Programming', items: ['Python', 'SQL', 'Bash', 'Git'] },
  { category: 'Databases', items: ['PostgreSQL', 'Neo4j', 'Cypher'] },
  { category: 'Backend', items: ['FastAPI'] },
  { category: 'Machine Learning', items: ['Scikit-learn', 'Random Forest', 'Regression', 'Classification'] },
  { category: 'Deep Learning', items: ['PyTorch', 'CNN', 'GNN Fundamentals', 'MONAI'] },
  { category: 'AI & GenAI', items: ['LangGraph', 'RAG', 'NLP', 'LLM Integration', 'Federated Learning'] },
  { category: 'Tools', items: ['Qdrant', 'Streamlit', 'Jupyter Notebook'] },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'Certification in AI and Machine Learning',
    institution: 'Daksh Gurukul — IIT Guwahati x Masai School',
    status: '2025 – 2026',
    description:
      'Focused specialization in machine learning algorithms, statistical modeling, deep learning, NLP, and applied computer vision.',
  },
  {
    title: 'Undergraduate Studies — Physics, Chemistry & Mathematics',
    institution: 'FGM Government College',
    status: '2021 – 2024',
    description:
      'Core quantitative foundation across calculus, probability, statistical mechanics, linear algebra, and analytical problem solving.',
  },
  {
    title: 'ITI Trade Certificate — Stenographer & Secretarial Assistant',
    institution: 'ITI Haryana',
    status: '2020 – 2021 · 85%',
    description:
      'Vocational trade certification in structured business communication, high-speed transcription, and documentation workflows.',
  },
];

export const HACKATHONS: HackathonItem[] = [
  { name: 'Synapse.AI Hackathon', organizer: 'DTU', year: '2026' },
  { name: 'HACKSAGON 2026', organizer: 'ABV-IIITM IEEE', year: '2026' },
  { name: "Nexify'26", organizer: 'Alta School x Sushant University', year: '2026' },
  { name: "RIFT '26", organizer: 'Physics Wallah Institute of Innovation', year: '2026' },
  { name: 'Devcation Delhi 2026', organizer: 'GDG On Campus', year: '2026' },
  { name: 'Pitch Night 2026', organizer: 'Google Student Ambassador', year: '2026' },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'iit-guwahati',
    title: 'Certification in AI and Machine Learning',
    issuer: 'IIT Guwahati x NSDC x Masai School',
    year: '2025 – 2026',
    category: 'certification',
    credentialUrl: 'https://drive.google.com/file/d/1CPZTPb9AuGv1QW-uQLcamFQ7JTpRjdJb/view',
    skillsVerified: ['Python', 'Supervised Learning', 'Deep Learning', 'Feature Engineering', 'Data Modeling'],
  },
  {
    id: 'devcation-2026',
    title: 'Devcation Delhi 2026 Certificate',
    issuer: 'GDG on Campus, IGDTUW x IIT Delhi',
    year: '2026',
    category: 'hackathon',
    credentialUrl: 'https://drive.google.com/file/d/1Hl4Z5eNZQi8HDRDxXF3IMasLEQ96dDXK/view',
    skillsVerified: ['Rapid Prototyping', 'Google Cloud', 'Collaborative Engineering'],
  },
  {
    id: 'hackdata-2026',
    title: 'Hackdata 2026 Certificate',
    issuer: 'Shiv Nadar University',
    year: '2026',
    category: 'hackathon',
    credentialUrl: 'https://drive.google.com/file/d/1FbuOM4-kJIqxaN7FUkM9W1_8RJModU-4/view',
    skillsVerified: ['Data Analytics', 'Recommendation Systems', 'Streamlit Dashboard'],
  },
  {
    id: 'google-ambassador',
    title: 'Google Student Ambassador Program',
    issuer: 'Google (Pitch Night Edition)',
    year: '2026',
    category: 'achievement',
    credentialUrl: 'https://drive.google.com/file/d/1GezRhDtOER4O57PBC3SdUKbZ0E7VXtGI/view',
    skillsVerified: ['Visual Storytelling', 'Technical Presentation', 'Problem Solving'],
  },
];
