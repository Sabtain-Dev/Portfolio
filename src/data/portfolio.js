// src/data/portfolio.js

import resumeUrl from './resume.pdf';

const portfolio = {
  profile: {
    name: 'Muhammad Sabtain Khan',
    role: 'AI Engineer / Full-Stack Developer',
    headline: 'Engineering intelligent systems.',
    shortBio:
      'I build AI applications and production-ready software across machine learning, LLMs, RAG, APIs, and modern web technologies.',
    location: 'Pakistan',
    availability: 'Available for AI and Full-Stack opportunities',
    resumeUrl: '#',
    email: 'msabtainkhan131@gmail.com',
    social: {
      github: 'https://github.com/Sabtain-Dev',
      linkedin: 'https://www.linkedin.com/in/msabtainkhan/',
    },
  },

  focus: [
    'AI Systems',
    'RAG / LLM',
    'ML Engineering',
    'Full-Stack Development',
  ],

  about: {
    title: 'Building intelligent software with practical engineering.',
    description:
      'I am an AI Engineer and Full-Stack Developer focused on building practical software systems that combine machine learning, LLMs, retrieval-augmented generation, backend engineering, and modern web technologies.',
    highlights: [
      'AI / Machine Learning',
      'LLM Applications',
      'RAG Systems',
      'Backend Engineering',
      'Full-Stack Development',
      'Production Deployment',
    ],
  },

  experience: [
    {
      id: 'experience-1',
      company: 'Sybrid Private Limited - A Lakson Group Company',
      role: 'Machine Learning Engineer',
      type: 'Internship',
      location: 'Remote / Pakistan',
      startDate: 'June 2025',
      endDate: 'August 2025',
      current: false,
      description:
        'Developed an end-to-end Pashto ASR pipeline using OpenAI Whisper (Medium, Large, and Quantized models) on the Mozilla Common Voice dataset, leveraging language-forced decoding to improve transcription accuracy and evaluating performance using WER and CER metrics. Analyzed speed-accuracy tradeoffs between quantized and full-precision transformer models for deployment optimization while gaining practical experience with transformer-based encoder-decoder architectures for low-resource language speech recognition.',
      responsibilities: [
        'Developed and optimized machine learning solutions for speech recognition in low-resource language settings.',
        'Conducted model evaluation, performance analysis, and benchmarking to identify optimal deployment strategies.',
        'Worked with transformer-based deep learning architectures for audio processing and sequence-to-sequence modeling.',
        'Performed data preparation, experimentation, and result analysis to improve system accuracy and efficiency.',
        'Collaborated on end-to-end AI pipeline development, from data processing and model implementation to performance validation.',
      ],
      technologies: [
        'Python',
        'FastAPI',
        'Docker',
        'Streamlit',
        'Pytorch',
        'Transformers',
        'Whisper',
        'LORA/ PEFT',
      ],
      achievements: [
        'Developed end-to-end Automatic Speech Recognition (ASR) system for Pakistani Pashto built by fine-tuning OpenAI Whisper using LoRA.',
        'Word Error Rate: 43.83% (Evaluated down from a baseline error rate of >100%)',
      ],
    },
    {
      id: 'experience-2',
      company: 'Brainex World Pvt. Ltd',
      role: 'Python Developer',
      type: 'Internship',
      location: 'Hybrid / Pakistan',
      startDate: 'July 2023',
      endDate: 'August 2023',
      current: false,
      description:
        'Built a strong foundation in Python programming by learning core concepts and developing mini-projects to apply theoretical knowledge in practical scenarios. Utilized Git for version control and strengthened problem-solving abilities through hands-on coding, debugging, and project-based learning.',
      responsibilities: [
        'Actively contributed to the development and maintenance of Python-based applications, managed source code using Git, participated in debugging and code optimization activities, and applied analytical thinking to solve programming challenges while following software development best practices.',
      ],
      technologies: [
        'Python',
        'Git',
        'GitHub',
        'Streamlit',
        'Numpy',
        'Pandas',
      ],
      achievements: [
        'Successfully developed and delivered multiple Python mini-projects, demonstrating strong proficiency in programming fundamentals and practical software development.',
        'Improved coding efficiency and collaboration readiness by adopting Git version control and strengthening problem-solving skills through hands-on debugging and project implementation.',
      ],
    },
  ],

  projects: [
    {
      id: 'speech-to-text-pashto',
      title: 'Speech-to-Text Finetuning — Pashto',
      category: 'AI / ASR / FINE-TUNING',
      featured: true,
      description:
        'An end-to-end Automatic Speech Recognition (ASR) system for Pakistani Pashto built by fine-tuning OpenAI Whisper using LoRA. The project includes a FastAPI backend, Streamlit frontend, Docker support, GitHub Actions CI, and Hugging Face integration for datasets and models.',
      problem: 'Describe the problem this project was designed to solve.',
      solution: 'Describe your technical solution and architecture.',
      technologies: [
        'Python',
        'Whisper',
        'LoRA / PEFT',
        'FastAPI',
        'Streamlit',
        'Docker',
      ],
      metrics: ['WER: 43.83%', '5,000+ audio samples'],
      github: 'https://github.com/Sabtain-Dev/STT-Whisper-Pashto',
      demo: 'https://youtu.be/vtoy1w7FSd0',
      caseStudy: '',
      image: '',

      // Featured projects use a vertical pipeline.
      systemFlow: [
        { type: 'INPUT', label: 'Audio', detail: 'Pashto speech' },
        { type: 'UI', label: 'Streamlit', detail: 'User interface' },
        { type: 'API', label: 'FastAPI', detail: 'POST /transcribe' },
        { type: 'PROCESS', label: 'Preprocess', detail: 'Audio validation' },
        { type: 'MODEL', label: 'Whisper + LoRA', detail: 'ASR inference' },
        { type: 'OUTPUT', label: 'Transcription', detail: 'Structured response' },
        { type: 'UI', label: 'Result', detail: 'Editable output' },
      ],
    },

    {
      id: 'lumeluxe-rag',
      title: 'Lumeluxe RAG Chatbot',
      category: 'AI / RAG / PRODUCTION',
      featured: false,
      description:
        'A production-oriented RAG chatbot capable of working with product information and conversational context.',
      problem: 'Describe the problem.',
      solution: 'Describe the RAG architecture and implementation.',
      technologies: [
        'FastAPI',
        'ChromaDB',
        'MongoDB Atlas',
        'Groq',
        'BGE Embeddings',
        'Docker',
      ],
      metrics: [
        'Live product data',
        'Conversation memory',
        'Rate limiting',
      ],
      github: 'https://github.com/Sabtain-Dev/RAG-Chatbot',
      demo: 'https://lumeluxe-chatbot.vercel.app/',
      caseStudy: '',
      image: '',

      systemFlow: [
        { type: 'INPUT', label: 'User Query', detail: 'Customer question' },
        { type: 'UI', label: 'Chat Widget', detail: 'Web interface' },
        { type: 'API', label: 'FastAPI', detail: 'POST /chat' },
        { type: 'RETRIEVE', label: 'BGE + ChromaDB', detail: 'Relevant context' },
        { type: 'CONTEXT', label: 'Grounded Prompt', detail: 'Context + memory' },
        { type: 'MODEL', label: 'Groq LLM', detail: 'Response generation' },
        { type: 'OUTPUT', label: 'Answer / Fallback', detail: 'Grounded response' },
      ],
    },

    {
      id: 'multimodal-ai-detection',
      title: 'Multimodal AI Content Detection Agent',
      category: 'AI / MULTIMODAL / DETECTION',
      featured: false,
      description:
        'A multimodal system designed to detect potentially AI-generated text, images, audio, and video using open-source pretrained models.',
      problem: 'Describe the detection problem.',
      solution: 'Describe the multimodal architecture and model pipeline.',
      technologies: [
        'PyTorch',
        'Transformers',
        'Hugging Face',
        'LangGraph',
        'FastAPI',
        'Gradio',
      ],
      metrics: [
        '84.16% historical validated accuracy',
        '3-model text ensemble',
        'Image ensemble',
      ],
      github:
        'https://github.com/Sabtain-Dev/Multimodal-AI-Content-Detection-Agent',
      demo: '',
      caseStudy: '',
      image: '',

      systemFlow: [
        { type: 'INPUT', label: 'Content', detail: 'Text / image / audio' },
        { type: 'ROUTER', label: 'Modality', detail: 'Input detection' },
        { type: 'PIPELINE', label: 'Detector', detail: 'Specialized pipeline' },
        { type: 'MODEL', label: 'AI Models', detail: 'Model inference' },
        { type: 'ENSEMBLE', label: 'Ensemble', detail: 'Model comparison' },
        { type: 'DECISION', label: 'Decision', detail: 'Normalized result' },
        { type: 'OUTPUT', label: 'Detection', detail: 'AI / Human' },
      ],
    },

    {
      id: 'ai-fashion',
      title: 'AI-Fashion — E-Commerce Website',
      category: 'WEB / E-COMMERCE / UI',
      featured: false,
      description:
        'AI-Fashion is a frontend-focused e-commerce website project with multiple pages, product catalog, and authentication interface.',
      problem: 'Describe the project objective.',
      solution: 'Describe the implementation.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
      metrics: [
        'Multi-page UI',
        'Product catalog',
        'Authentication interface',
      ],
      github: 'https://github.com/Sabtain-Dev/E-Commerce-Website',
      demo: 'https://sabtain-dev.github.io/E-Commerse-Website/',
      caseStudy: '',
      image: '',

      systemFlow: [
        { type: 'INPUT', label: 'User', detail: 'Customer interaction' },
        { type: 'UI', label: 'Frontend', detail: 'HTML / CSS / JS' },
        { type: 'REQUEST', label: 'Request', detail: 'Application action' },
        { type: 'API', label: 'PHP', detail: 'Server logic' },
        { type: 'DATA', label: 'App Data', detail: 'Products / users' },
        { type: 'PROCESS', label: 'Response', detail: 'Processed result' },
        { type: 'OUTPUT', label: 'Interface', detail: 'Updated UI' },
      ],
    },
  ],

  skills: {
    aiMachineLearning: {
      label: 'AI / MACHINE LEARNING',
      skills: [
        'Python',
        'PyTorch',
        'Tensorflow',
        'Pandas',
        'Transformers',
        'Whisper',
        'Numpy',
        'Hugging Face',
        'PEFT / LoRA',
      ],
    },

    aiSystems: {
      label: 'AI SYSTEMS',
      skills: [
        'RAG',
        'LLM Applications',
        'Embeddings',
        'ChromaDB',
        'Langchain',
        'LangGraph',
        'Model Evaluation',
      ],
    },

    backendInfrastructure: {
      label: 'BACKEND / INFRASTRUCTURE',
      skills: [
        'FastAPI',
        'REST APIs',
        'Docker',
        'Docker Compose',
        'Git',
        'GitHub',
        'GitHub Actions',
      ],
    },

    frontendWeb: {
      label: 'FRONTEND / WEB',
      skills: [
        'React',
        'JavaScript',
        'HTML',
        'CSS',
        'Tailwind CSS',
        'Streamlit',
        'Gradio',
        'Three.js',
        'GSAP',
      ],
    },

    cloudanddeployment: {
      label: 'CLOUD & DEPLOYMENT',
      skills: [
        'Docker',
        'Vercel',
        'Render',
        'Snapdeploy',
        'MongoDB Atlas',
        'Hugging Face Spaces',
        'Netlify',
        'Superbase',
      ],
    },
  },

  services: [
    {
      id: 'ai-applications',
      title: 'AI APPLICATIONS',
      description:
        'Building practical AI-powered applications using modern machine learning and LLM technologies.',
    },
    {
      id: 'rag-llm',
      title: 'RAG & LLM SYSTEMS',
      description:
        'Designing retrieval-augmented generation systems, embeddings pipelines, vector search, and LLM applications.',
    },
    {
      id: 'ml-engineering',
      title: 'ML ENGINEERING',
      description:
        'Developing, evaluating, and integrating machine learning models into usable software systems.',
    },
    {
      id: 'full-stack',
      title: 'FULL-STACK DEVELOPMENT',
      description:
        'Building modern frontend interfaces, backend APIs, databases, and production-ready applications.',
    },
  ],

  education: [
    {
      id: 'education-1',
      institution:
        'Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology',
      degree: 'Bachelors in Artificial Intelligence',
      field: 'Artificial Intelligence',
      startDate: '2022',
      endDate: '2026',
      description:
        'Optional short description about your degree or relevant academic work.',
    },
  ],

  certifications: [
    {
      id: 'certification-1',
      title: 'Introduction to Git & Github',
      issuer: 'Google',
      date: 'Decemeber 2025',
      credentialUrl:
        'https://www.coursera.org/account/accomplishments/verify/EQ1X7C8LAIIQ',
      description:
        'Understand why version control is a fundamental tool for coding and collaboration, install and run Git on your local machine, use and interact with GitHub, collaborate with others through remote repositories',
    },

    {
      id: 'certification-2',
      title: 'Introduction to AI Agents',
      issuer: 'Datacamp',
      date: 'February 2026',
      credentialUrl:
        'https://www.datacamp.com/completed/statement-of-accomplishment/course/e07884bd5eb8049d480b420697e9cabe58e8e392?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa',
      description:
        'Get introduced to what AI agents are, how they differ from traditional automation and AI systems, how AI agents think and act through frameworks and how to use and design AI agents with intention and care.',
    },
  ],

  research: [
    {
      id: 'research-1',
      title: 'RESEARCH / EXPERIMENT TITLE',
      category: 'AI / MACHINE LEARNING',
      description:
        'Research, experimentation, model evaluation, or technical investigation.',
      technologies: ['Python', 'PyTorch'],
      url: '',
    },
  ],

  openSource: [
    {
      id: 'opensource-1',
      title: 'OPEN SOURCE PROJECT',
      description: 'Describe your open-source contribution or project.',
      technologies: ['Python', 'FastAPI'],
      github: '',
    },
  ],

  resume: {
    url: resumeUrl,
    label: 'Download Resume',
  },
};

export default portfolio;