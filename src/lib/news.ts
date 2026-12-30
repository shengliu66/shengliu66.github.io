export interface NewsItem {
  year: string;
  date: string;
  text: string;
  highlight?: string;
  href?: string;
  featured?: boolean;
}

export interface NewsGroup {
  year: string;
  items: NewsItem[];
}

export const news: NewsGroup[] = [
  {
    year: "2026",
    items: [
      {
        year: "2026",
        date: "12",
        text: "Serving as an Area Chair for ICML, ICLR, and NeurIPS.",
        highlight: "Area Chair for ICML, ICLR, and NeurIPS",
        featured: true,
      },
      {
        year: "2026",
        date: "12",
        text: "TextGrad, AgentFlow, and OctoTools have collectively attracted 7,000+ GitHub stars.",
        highlight: "7,000+ GitHub stars",
        featured: true,
      },
      {
        year: "2026",
        date: "12",
        text: "Orgnaizing NeurIPS GenAI for Healthcare workshop",
        highlight: "NeurIPS workshop",
        href: "https://genai4health.github.io/2026-NeurIPS/",
        featured: true,
      },
      {
        year: "2026",
        date: "11",
        text: "Cerebra accepted at Nature BME.",
        highlight: "Nature BME",
        href: "https://arxiv.org/abs/2603.21597",
        featured: true,
      },
      
      {
        year: "2026",
        date: "04",
        text: "GPT-Radplan: AI system for radiotherapy treatment planning received Best in Therapy",
        highlight: "AAPM Best in Therapy",
        href: "https://pubmed.ncbi.nlm.nih.gov/40664228/",
        featured: true,
      },
      {
        year: "2026",
        date: "04",
        text: "AgentFlow, our trainable multi-agent system, selected for an ICLR 2026 Oral (Top 1.1%).",
        highlight: "ICLR 2026 Oral (Top 1.1%)",
        href: "https://agentflow.stanford.edu/",
        featured: true,
      },
      {
        year: "2026",
        date: "03",
        text: "Introducing Cerebra, a multidisciplinary AI board for dementia characterization and risk assessment, evaluated across three million patients from four healthcare systems.",
        highlight: "Cerebra",
        href: "https://arxiv.org/abs/2603.21597",
        featured: true,
      },
      {
        year: "2026",
        date: "02",
        text: "Gave invited research seminars at Columbia University, Cornell University, Johns Hopkins University, UNC, University of Wisconsin–Madison, NYU, Ohio State University, and Purdue University.",
        highlight: "invited research seminars",
        featured: true,
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        year: "2025",
        date: "12",
        text: "Our work on unsupervised manifold learning of dynamic brain data published in Nature Computational Science.",
        highlight: "Nature Computational Science",
        href: "https://www.nature.com/articles/s43588-025-00911-9",
      },
      {
        year: "2025",
        date: "10",
        text: "Co-organized the Computer Vision for Automated Medical Diagnosis Workshop at ICCV 2025.",
        highlight: "Workshop at ICCV 2025",
      },
      {
        year: "2025",
        date: "09",
        text: "Our work on amplified hallucinations in multimodal reasoning models accepted at NeurIPS 2025.",
        highlight: "NeurIPS 2025",
        href: "https://mlrm-halu.github.io/",
      },
      {
        year: "2025",
        date: "09",
        text: "Invited talk at the Symposium on AI Medicine, Stanford University.",
        highlight: "Symposium on AI Medicine",
      },
      {
        year: "2025",
        date: "08",
        text: "Invited talks at the National University of Singapore, University of Macau, HKU, and HKUST.",
        highlight: "Invited talks",
      },
      {
        year: "2025",
        date: "06",
        text: "Invited research talk at Hippocratic AI.",
        highlight: "Hippocratic AI",
      },
      {
        year: "2025",
        date: "05",
        text: "OctoTools received the Best Paper Award at the KnowledgeNLP Workshop at NAACL 2025.",
        highlight: "Best Paper Award",
        href: "https://github.com/octotools/octotools",
      },
      {
        year: "2025",
        date: "04",
        text: "Invited talks at NYU's CILVR Lab and Center for Advanced Imaging, and at Columbia University.",
        highlight: "Invited talks",
      },
      {
        year: "2025",
        date: "04",
        text: "Serving as an Area Chair for ICLR 2026 and NeurIPS 2025.",
        highlight: "Area Chair",
      },
      {
        year: "2025",
        date: "03",
        text: "TextGrad, our framework for optimizing AI systems through language model feedback, published in Nature.",
        highlight: "Nature",
        href: "https://www.nature.com/articles/s41586-025-08661-4",
        featured: true,
      },
      {
        year: "2025",
        date: "03",
        text: "Served as Local Chair for the Conference on Parsimony and Learning (CPAL 2025) at Stanford and Area Chair for ACML 2025.",
        highlight: "Local Chair",
      },
      {
        year: "2025",
        date: "02",
        text: "Our work on reducing vision-language model hallucinations via latent space steering selected for an ICLR 2025 Spotlight.",
        highlight: "ICLR 2025 Spotlight",
        href: "https://github.com/shengliu66/VTI",
      },
      {
        year: "2025",
        date: "02",
        text: "MedTrinity-25M, a large-scale multimodal dataset for medicine covering over 25 million images, accepted at ICLR 2025.",
        highlight: "MedTrinity-25M",
      },
      {
        year: "2025",
        date: "02",
        text: "Our systematic evaluation of data reconstruction attacks and defenses accepted at AISTATS 2025.",
        highlight: "AISTATS 2025",
      },
      {
        year: "2025",
        date: "02",
        text: "Released OctoTools, an open-source agentic framework with extensible tools for complex reasoning.",
        highlight: "OctoTools",
        href: "https://github.com/octotools/octotools",
      },
      {
        year: "2025",
        date: "01",
        text: "Guest lecture at UC Santa Cruz, hosted by Prof. Yuyin Zhou.",
        highlight: "UC Santa Cruz",
      },
    ],
  },
  {
    year: "2024",
    items: [
      {
        year: "2024",
        date: "11",
        text: "Invited talk at the UIUC NLP Seminar, hosted by Prof. Heng Ji.",
        highlight: "UIUC NLP Seminar",
      },
      {
        year: "2024",
        date: "09",
        text: "Co-organized the GenAI for Health Workshop at NeurIPS 2024.",
        highlight: "GenAI for Health Workshop",
        href: "https://aihealth.ischool.utexas.edu/GenAI4HealthNeurips2024/",
      },
      {
        year: "2024",
        date: "09",
        text: "Our work on unified training-free guidance for diffusion models selected for a NeurIPS 2024 Spotlight.",
        highlight: "NeurIPS 2024 Spotlight",
        href: "https://arxiv.org/abs/2409.15761",
      },
      {
        year: "2024",
        date: "07",
        text: "GPT-RadPlan, our multimodal AI agent for automated radiotherapy planning, received the Best in Physics recognition at AAPM 2024.",
        highlight: "Best in Physics",
        href: "https://med.stanford.edu/medphysics/news/2024-07-23.html",
      },
      {
        year: "2024",
        date: "07",
        text: "Our work on large language models in scientific papers accepted at COLM 2024.",
        highlight: "COLM 2024",
      },
      {
        year: "2024",
        date: "06",
        text: "Introduced TextGrad, an open-source framework for automatic differentiation via text.",
        highlight: "TextGrad",
        href: "https://github.com/zou-group/textgrad",
      },
      {
        year: "2024",
        date: "06",
        text: "In-Context Vectors (ICV), our approach to controllable in-context learning through latent space steering, accepted at ICML 2024.",
        highlight: "In-Context Vectors (ICV)",
        href: "https://github.com/shengliu66/ICV",
      },
      {
        year: "2024",
        date: "06",
        text: "Our study of AI-modified content in scientific peer reviews selected for an ICML 2024 Oral.",
        highlight: "ICML 2024 Oral",
        href: "https://proceedings.mlr.press/v235/liang24b.html",
      },
      {
        year: "2024",
        date: "03",
        text: "Co-authored research featured in a New York Times opinion piece on AI-generated scientific content.",
        highlight: "New York Times",
      },
      {
        year: "2024",
        date: "03",
        text: "Our theoretical analysis of neural collapse and robust self-supervised learning accepted at TMLR.",
        highlight: "TMLR",
      },
    ],
  },
];

export const allNews = news.flatMap((g) => g.items);