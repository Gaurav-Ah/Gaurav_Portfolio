import krishimintPreview from '../assets/krishimint-preview.webp';

export const ROLE_MATCH_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'data-eng', label: 'Data Engineering' },
  { id: 'backend', label: 'Full-Stack' },
];

export const PROJECTS = [
  {
    id: 'krishimint',
    num: '#01',
    featured: true,
    roles: ['ai-ml'],
    title: 'KrishiMint',
    subtitle: 'AI Farmer-Worker Matching Platform',
    previewImage: krishimintPreview,
    metrics: ['Agentic AI', 'n8n + LLM', 'Jan 2026'],
    simpleStory: {
      problem: 'Farmers struggle to find reliable farm workers with the right skills on time.',
      outcome:
        'Created an AI matching assistant that pairs farmers and workers automatically based on crop needs, location, and availability.',
    },
    stackLine: 'Agentic AI · n8n Automation · LLM · Prompt Engineering',
    description:
      'AI-powered workforce platform that intelligently matches farmers with suitable workers based on skills, location, availability, and crop requirements.',
    role: 'AI & Automation Developer',
    links: [
      {
        label: 'Live App ↗',
        href: 'https://krishimentt.gauravahire1122.workers.dev',
        variant: 'accent',
      },
      {
        label: 'Backend API ↗',
        href: 'https://krishimentt1-api.onrender.com/api/',
        variant: 'ghost',
      },
      { label: 'GitHub', href: 'https://github.com/Gaurav-Ah', variant: 'ghost' },
    ],
  },
  {
    id: 'placementor',
    num: '#02',
    featured: true,
    roles: ['ai-ml', 'backend'],
    title: 'PlaceMentor',
    subtitle: 'AI Career & Placement Prep',
    metrics: ['NLP + LLM', 'Flask API', 'Resume Scoring'],
    simpleStory: {
      problem: 'Students often lack personalized feedback when preparing for technical interviews.',
      outcome:
        'Built an AI placement mentor that evaluates resumes, suggests skill gaps, and guides interview prep.',
    },
    stackLine: 'Python · NLP · LLM · Flask · Machine Learning',
    description:
      'Self-driven AI career readiness platform helping students analyze resumes, practice interview questions, and track placement preparation.',
    role: 'AI & Backend Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Gaurav-Ah/PlaceMentor',
        variant: 'accent',
      },
    ],
  },
  {
    id: 'careconnect',
    num: '#03',
    featured: true,
    roles: ['ai-ml', 'backend'],
    title: 'CareConnect',
    subtitle: 'Smart Healthcare Triage',
    metrics: ['ML Triage', 'Flask + MySQL', 'REST APIs'],
    simpleStory: {
      problem: 'Patients often wait too long to understand symptoms and reach the right specialist.',
      outcome:
        'Designed a smart assistant that streamlines symptom intake and connects patients with appropriate care faster.',
    },
    stackLine: 'Python · Machine Learning · Flask · MySQL · REST APIs',
    description:
      'Healthcare support application combining ML-assisted symptom triage with clean patient-doctor appointment workflows.',
    role: 'ML & Backend Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Gaurav-Ah/CareConnect',
        variant: 'accent',
      },
    ],
  },
  {
    id: 'zomato-de',
    num: '#04',
    featured: true,
    roles: ['data-eng'],
    title: 'Data Pipelines (Zomato DE)',
    subtitle: 'Cloud Storage • Data Transform • AI Tools',
    metrics: ['AWS S3 + Snowflake', 'Airflow + dbt', 'Oct 2026'],
    simpleStory: {
      problem: 'Raw food delivery logs are messy and too slow to analyze manually.',
      outcome:
        'Built an automated cloud pipeline that cleans Zomato order data and turns it into ready-to-use business insights.',
    },
    stackLine: 'Python · AWS S3 · Snowflake · dbt · Apache Airflow',
    description:
      'Built an end-to-end data pipeline to process Zomato food delivery data and generate useful insights using cloud storage, data transformation, and AI tools.',
    role: 'Data Engineer',
    links: [
      { label: 'GitHub', href: 'https://github.com/Gaurav-Ah', variant: 'ghost' },
    ],
  },
  {
    id: 'final-year-project',
    num: '#05',
    featured: false,
    roles: ['ai-ml', 'backend'],
    title: 'Final Year Project',
    subtitle: 'B.Tech AI & Data Science Capstone',
    metrics: ['KKWIEER', 'AI & DS', 'GitHub'],
    simpleStory: {
      problem: 'Final-year B.Tech capstone repository.',
      outcome: 'Source code and implementation hosted on GitHub.',
    },
    stackLine: 'AI & Data Science · Collaborative Capstone',
    description: 'B.Tech AI & Data Science final year project repository.',
    role: 'Developer',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Sushant2397/finalyear-project',
        variant: 'accent',
      },
    ],
  },
  {
    id: 'banking-app',
    num: '#06',
    featured: false,
    roles: ['backend'],
    title: 'Banking App REST API',
    subtitle: 'Production-Ready Spring Boot Backend',
    metrics: ['Spring Boot', 'Java + MySQL', 'REST API'],
    simpleStory: {
      problem: 'Financial apps need rock-solid, error-free handling of accounts and transactions.',
      outcome:
        'Engineered a production-ready banking backend from scratch with secure account and transfer endpoints.',
    },
    stackLine: 'Java · Spring Boot · MySQL · REST APIs · Postman',
    description:
      'Complete development lifecycle from Spring Initializer to production-ready RESTful endpoints for real-world banking operations.',
    role: 'Backend Developer',
    links: [
      { label: 'GitHub', href: 'https://github.com/Gaurav-Ah', variant: 'ghost' },
    ],
  },
];
