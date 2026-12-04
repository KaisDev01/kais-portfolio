export const profile = {
  name: 'Kais Ben Hadj Hassen',
  firstName: 'Kais',
  title: 'Software Engineer · .NET & Generative AI',
  location: 'Sofia, Bulgaria',
  email: 'kais.belhadjhassen@gmail.com',
  github: 'https://github.com/KaisDev01',
  linkedin: 'https://www.linkedin.com/in/kais-ben-hadj-hassen-22355a21b/',
  cv: '/Kais-Ben-Hadj-Hassen-CV.pdf',
  roles: [
    'multi-agent systems with Semantic Kernel',
    'RAG pipelines that actually answer',
    'MCP servers for real business tools',
    'clean, tested N-Layer .NET backends',
    'Blazor & Angular frontends',
  ],
  summary:
    'Software engineer with 4+ years of experience in the Microsoft ecosystem (.NET, C#, ASP.NET Core, Blazor Server & WebAssembly) and generative AI. I build reliable LLM-based products on clean, tested backends: multi-agent systems, RAG pipelines, MCP servers and prompt engineering with Azure OpenAI, GPT-4o and Claude. Comfortable across the stack with Angular, SQL Server and Azure DevOps.',
}

export const stats = [
  { value: 4, suffix: '+', label: 'Years of experience' },
  { value: 50, suffix: '%', label: 'Faster spec drafting' },
  { value: 60, suffix: '%', label: 'Shorter bug lifespan' },
  { value: 3, suffix: '', label: 'Spoken languages' },
]

export type Experience = {
  role: string
  company: string
  where?: string
  period: string
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    role: '.NET & Agentic AI Engineer',
    company: 'Freelance',
    period: 'Mar 2026 — Present',
    points: [
      'Designed and built a peer-to-peer rental and services marketplace driven by a voice AI assistant.',
      'Architected a multi-agent system in which an orchestrator routes requests to 3 specialised agents (search, matchmaking, support) with Semantic Kernel and LangChain.',
      'Built MCP servers exposing business tools (listings, bookings, profiles) to the agents.',
      'Implemented a RAG pipeline with embeddings, a vector store and semantic search over ~1,000 listings, answering in under 2 seconds.',
      'Integrated voice interaction with Whisper speech-to-text and GPT-4o / Claude for understanding and replies.',
      'Developed an N-Layer .NET 8 backend with a dedicated AI layer, REST API and SQL Server, plus an Expo React Native mobile app.',
    ],
    stack: ['.NET 8', 'C#', 'Semantic Kernel', 'LangChain', 'MCP', 'RAG', 'GPT-4o', 'Claude', 'Whisper', 'SQL Server', 'React Native'],
  },
  {
    role: 'Full Stack .NET & AI Engineer',
    company: 'DevNewTech',
    where: 'Paris, France',
    period: 'Oct 2023 — Mar 2026',
    points: [
      'Led functional design and entity modelling, and implemented a layered (N-Layer) architecture.',
      'Designed agentic workflows chaining analysis, drafting and validation to generate specifications, diagrams and business schemas, cutting drafting time by ~50%.',
      'Wrote and optimised prompts to generate text, images, graphs and structured data with Azure OpenAI and other models.',
      'Secured a document portal for ~200 users with role-based access control, and built its admin panel and interfaces to view, download or receive documents by email (.NET, Angular).',
      'Designed and modelled SQL Server and MySQL databases, and improved data-access performance with EF Core, cutting key query times by ~40%.',
      'Covered core and advanced features with xUnit unit tests (~80% code coverage).',
      'Set up CI/CD with GitHub Actions, deployed and maintained the platform on Azure, and took part in Agile ceremonies (Daily Scrum, retrospectives).',
    ],
    stack: ['.NET', 'C#', 'Blazor WASM', 'Angular', 'Azure OpenAI', 'SQL Server', 'MySQL', 'Entity Framework', 'xUnit', 'GitHub Actions', 'IIS', 'Azure'],
  },
  {
    role: 'Data Scientist Intern',
    company: 'Crewmeister by ATOSS Aloud GmbH',
    where: 'Munich, Germany (Remote)',
    period: 'Apr 2023 — Oct 2023',
    points: [
      'Designed and optimised data pipelines, automating ETL processes and reducing bug lifespan by 60% with real-time alerts.',
      'Developed and analysed Looker Studio dashboards, optimising billing and increasing monthly revenue by €30,000.',
      'Created a data connector with Google Apps Script for cost-effective KPI visualisation, then moved KPI queries to an on-demand model, reducing BigQuery billing by 70%.',
      'Developed a Weibull time-to-event RNN model for customer churn prediction, achieving a concordance index of 89%.',
    ],
    stack: ['Apache Airflow', 'BigQuery', 'Looker Studio', 'Google Apps Script', 'Python'],
  },
  {
    role: '.NET Developer Intern',
    company: 'Cydista',
    where: 'Sousse, Tunisia',
    period: 'Jul 2022 — Feb 2023',
    points: [
      'Analysed requirements and wrote the functional scoping, technical specifications and physical architecture.',
      'Designed an architecture based on The Standard, with generation templates for entities, services, controllers and brokers, cutting new-service setup time by ~70%.',
      'Developed an AI model inferring entity attributes from entity names, with dynamic expressions.',
      'Set up a Docker environment for automated generation and deployment of web services, with CLI logging.',
    ],
    stack: ['.NET', 'C#', 'Blazor WASM', 'SQL Server', 'Entity Framework', 'xUnit', 'Docker', 'AI'],
  },
]

export type Project = {
  name: string
  tagline: string
  description: string
  tags: string[]
  accent: string
  metric: string
}

export const featured = {
  name: 'Voice AI Marketplace',
  tagline: 'Freelance · 2026 — present',
  description:
    'A peer-to-peer rental & services marketplace where a voice assistant does the heavy lifting. An orchestrator agent routes requests to search, matchmaking and support agents that reach real data through MCP servers and a RAG layer searching ~1,000 listings in under 2 seconds. Whisper handles speech, GPT-4o and Claude handle understanding and replies.',
  tags: ['.NET 8', 'Semantic Kernel', 'LangChain', 'MCP', 'RAG', 'GPT-4o', 'Claude', 'Whisper', 'React Native'],
}

export const projects: Project[] = [
  {
    name: 'AI Spec Generator',
    tagline: 'DevNewTech',
    description:
      'Agentic workflows that chain analysis, drafting and validation to generate functional specifications, diagrams and business schemas — cutting drafting time by ~50%, with prompts tuned for text, images, graphs and structured data.',
    tags: ['Azure OpenAI', 'Blazor', 'Agentic workflows', 'Azure'],
    accent: 'from-cyan-400 to-blue-500',
    metric: '~50% less drafting time',
  },
  {
    name: 'Secure Document Portal',
    tagline: 'DevNewTech',
    description:
      'A document portal for ~200 users with role-based access control and an admin panel, where users view, download or receive their documents by email. Backed by carefully modelled SQL Server data, ~40% faster key queries and ~80% test coverage.',
    tags: ['Angular', '.NET', 'RBAC', 'SQL Server'],
    accent: 'from-emerald-400 to-teal-500',
    metric: '~200 users · ~80% test coverage',
  },
  {
    name: 'Churn Prediction & KPIs',
    tagline: 'Crewmeister · Data Science',
    description:
      'Automated ETL pipelines with real-time alerts, Looker Studio dashboards that lifted monthly revenue by €30K, and a Weibull time-to-event RNN predicting customer churn.',
    tags: ['Airflow', 'BigQuery', 'Looker Studio', 'RNN'],
    accent: 'from-violet-400 to-fuchsia-500',
    metric: '89% concordance · −70% BigQuery bill',
  },
  {
    name: '.NET Service Generator',
    tagline: 'Cydista',
    description:
      'Templates following The Standard that generate entities, services, controllers and brokers, an AI model inferring entity attributes from names, and Dockerised automated deployment.',
    tags: ['The Standard', 'Blazor', 'Docker', 'AI'],
    accent: 'from-amber-400 to-pink-500',
    metric: '~70% faster new-service setup',
  },
]

export const skills: { group: string; icon: string; items: string[] }[] = [
  { group: 'AI & Agents', icon: 'brain', items: ['Semantic Kernel', 'LangChain', 'Multi-agent systems', 'MCP', 'RAG', 'Tool calling', 'Vector databases', 'Prompt Engineering', 'Azure OpenAI', 'GPT-4o', 'Claude', 'Whisper'] },
  { group: 'Languages', icon: 'code', items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { group: 'Frameworks', icon: 'layout', items: ['.NET 8', 'ASP.NET Core', 'Blazor (Server & WASM)', 'Entity Framework Core', 'Angular', 'React Native (Expo)'] },
  { group: 'Databases', icon: 'database', items: ['SQL Server', 'MySQL', 'MongoDB', 'Firebase', 'BigQuery'] },
  { group: 'Cloud & DevOps', icon: 'cloud', items: ['Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Azure DevOps', 'Jenkins', 'IIS'] },
  { group: 'Architecture & Testing', icon: 'layers', items: ['N-Layer', 'The Standard', 'REST APIs', 'xUnit'] },
  { group: 'Data', icon: 'chart', items: ['Apache Airflow', 'BigQuery', 'Looker Studio', 'Google Apps Script', 'ETL pipelines', 'Churn modelling'] },
  { group: 'Methods & Tools', icon: 'wrench', items: ['Agile / Scrum', 'Git', 'Visual Studio', 'Power BI'] },
]

export const marquee = ['.NET 8', 'C#', 'Semantic Kernel', 'LangChain', 'MCP', 'RAG', 'GPT-4o', 'Claude', 'Azure OpenAI', 'Whisper', 'Blazor', 'Angular', 'React Native', 'TypeScript', 'SQL Server', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'BigQuery']

export const education = [
  { title: 'Computer Science Engineering Degree', school: 'École Polytechnique de Sousse', year: '2023' },
]

export const languages = [
  { name: 'English', level: 'Bilingual' },
  { name: 'French', level: 'Bilingual' },
  { name: 'Arabic', level: 'Native' },
]

export const interests = ['Volunteering at AVAPACS, supporting cancer patients in Sousse', 'Sports', 'Environment']
