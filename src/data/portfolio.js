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
        'Developed an end-to-end Pashto ASR pipeline using OpenAI Whisper on self-created Pashto dataset, leveraging language-forced decoding to improve transcription accuracy and evaluating performance using WER and CER metrics.',
      // responsibilities: [
      //   'Developed and optimized machine learning solutions for speech recognition in low-resource language settings.',
      //   'Conducted model evaluation, performance analysis, and benchmarking to identify optimal deployment strategies.',
      //   'Worked with transformer-based deep learning architectures for audio processing and sequence-to-sequence modeling.',
      //   'Performed data preparation, experimentation, and result analysis to improve system accuracy and efficiency.',
      //   'Collaborated on end-to-end AI pipeline development, from data processing and model implementation to performance validation.',
      // ],
      technologies: [
        'Python',
        'Kaggle',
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
      // responsibilities: [
      //   'Actively contributed to the development and maintenance of Python-based applications, managed source code using Git, participated in debugging and code optimization activities, and applied analytical thinking to solve programming challenges while following software development best practices.',
      // ],
      technologies: [
        'Python',
        'Git',
        'GitHub',
        'Streamlit',
        'Numpy',
        'Pandas',
      ],
      achievements: [
        'Successfully developed and delivered multiple Python mini-projects, demonstrating proficiency in fundamentals and practical development.',
        'Improved coding efficiency, collaboration by adopting Git version control and strengthening problem-solving skills through project implementation.',
      ],
    },
  ],

  projects: [
    {
      id: 'speech-to-text-pashto',
      title: 'STT Whisper Pashto',
      category: 'JUPYTER NOTEBOOK',
      description:
        'A LoRA-fine-tuned Whisper system that turns Pashto speech into text, deployed as a real-time Streamlit web app.',
      github: 'https://github.com/Sabtain-Dev/STT-Whisper-Pashto',

      // System design: Streamlit UI -> FastAPI -> audio preprocessing -> Whisper-Small + LoRA -> transcript.
    },
    {
      id: 'multimodal-ai-detection',
      title: 'Multimodal AI Content Detection Agent',
      category: 'PYTHON',
      description:
        'Detects AI-generated text, images, and audio with pretrained models; video detection is planned.',
      github:
        'https://github.com/Sabtain-Dev/Multimodal-AI-Content-Detection-Agent',

      // System design: file router -> text majority-vote or audio detector pipeline, or image score ensemble -> normalized result; video is planned.
    },
    {
      id: 'rag-chatbot',
      title: 'RAG Chatbot',
      category: 'PYTHON',
      description:
        'An e-commerce support chatbot with a CLI and FastAPI backend, using BGE embeddings, ChromaDB, and an LLM.',
      github: 'https://github.com/Sabtain-Dev/RAG-Chatbot',

      // System design: customer query -> FastAPI or CLI -> BGE embeddings + ChromaDB retrieval -> LLM response.
    },
    {
      id: 'lumeluxe-e-commerce-store',
      title: 'LumeLuxe E-Commerce Store',
      category: 'JAVASCRIPT',
      description:
        'An e-commerce storefront for skincare and beauty products.',
      github: 'https://github.com/Sabtain-Dev/LumeLuxe-E-Commerce-Store',

      // System design: storefront UI -> product catalog -> shopping experience.
    },
    {
      id: 'e-commerce-website',
      title: 'AI-Fashion E-Commerce Website',
      category: 'HTML',
      description:
        'A multi-page fashion storefront with concept-level personalization in its UI; AI/ML integration is a future possibility.',
      github: 'https://github.com/Sabtain-Dev/E-Commerce-Website',

      // System design: customer -> multi-page storefront -> product catalog and authentication UI.
    },
    {
      id: 'a-star-visualizer',
      title: 'A* Pathfinding Visualizer',
      category: 'PYTHON',
      description:
        'A Streamlit visualizer for setting start and end points, adding barriers, and watching A* pathfinding step by step.',
      github: 'https://github.com/Sabtain-Dev/A-Star-Visualizer-Streamlit',

      // System design: interactive grid input -> A* search -> step-by-step Streamlit visualization.
    },
    {
      id: 'virtual-desktop-assistant',
      title: 'Virtual Desktop Assistant',
      category: 'PYTHON',
      description:
        'A voice-enabled desktop assistant combining speech recognition, Python, and AI.',
      github: 'https://github.com/Sabtain-Dev/Virtual-Desktop-Assistant',

      // System design: microphone input -> speech recognition -> assistant logic -> spoken or desktop response.
    },
    {
      id: 'web-development',
      title: 'Web Development',
      category: 'HTML',
      description:
        'A collection documenting hands-on learning across frontend and backend web technologies.',
      github: 'https://github.com/Sabtain-Dev/Web-Development',

      // System design: learning examples spanning frontend interfaces and backend technologies.
    },
    {
      id: 'pytorch',
      title: 'PyTorch Learning Projects',
      category: 'JUPYTER NOTEBOOK',
      description:
        'A hands-on PyTorch collection covering tensors, models, training loops, and deep learning projects.',
      github: 'https://github.com/Sabtain-Dev/Pytorch',

      // System design: notebook examples progress from tensor operations to model training workflows.
    },
    {
      id: 'tensorflow',
      title: 'TensorFlow CNN Projects',
      category: 'JUPYTER NOTEBOOK',
      description:
        'CNN and Keras exercises covering image preprocessing, classification, callbacks, and visualization.',
      github: 'https://github.com/Sabtain-Dev/Tensorflow',

      // System design: image preprocessing -> CNN training and callbacks -> classification and visualizations.
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence Learning',
      category: 'JUPYTER NOTEBOOK',
      description:
        'A hands-on collection of machine learning and deep learning notebooks.',
      github: 'https://github.com/Sabtain-Dev/Artificial-Intelligence',

      // System design: independent notebooks explore machine learning and deep learning topics.
    },
    {
      id: 'video-caption-generator',
      title: 'Video Caption Generator',
      category: 'JUPYTER NOTEBOOK',
      description:
        'A notebook project that generates captions based on video content.',
      github: 'https://github.com/Sabtain-Dev/Video-Caption-Generator',

      // System design: video input -> visual content analysis -> generated caption.
    },
    {
      id: 'projects',
      title: 'Programming Projects Collection',
      category: 'JUPYTER NOTEBOOK',
      description:
        'A collection of projects reflecting a growing programming journey.',
      github: 'https://github.com/Sabtain-Dev/Projects',

      // System design: a collection of standalone programming exercises and projects.
    },
    {
      id: 'bank-management-system',
      title: 'Bank Management System',
      category: 'C++',
      description:
        'A C++ banking application for account operations with file-based data storage.',
      github: 'https://github.com/Sabtain-Dev/Bank-Management-System',

      // System design: account operations -> banking logic -> file-based account storage.
    },
    {
      id: 'inventory-management-system',
      title: 'Inventory Management System',
      category: 'C++',
      description:
        'A console inventory system with admin/user roles, product CRUD, sorting, linked lists, and file persistence.',
      github: 'https://github.com/Sabtain-Dev/Inventory-Management-System',

      // System design: role-based console UI -> product CRUD and sorting -> linked-list data -> file persistence.
    },
    {
      id: 'food-delivery-system',
      title: 'Food Delivery System',
      category: 'C++',
      description:
        'A C++ food-ordering application with payment processing for restaurant orders.',
      github: 'https://github.com/Sabtain-Dev/Food-Delivery-System',

      // System design: customer order -> menu and order handling -> payment processing.
    },
    {
      id: 'git-mastery',
      title: 'Git Mastery',
      category: 'PYTHON',
      description:
        'A sandbox repository for experimenting with Git and version-control workflows.',
      github: 'https://github.com/Sabtain-Dev/Git-Mastery',

      // System design: independent exercises demonstrate version-control workflows.
    },
    {
      id: 'portfolio',
      title: 'Portfolio Website',
      category: 'JAVASCRIPT',
      description:
        'A personal portfolio website introducing the developer and their work.',
      github: 'https://github.com/Sabtain-Dev/Portfolio',

      // System design: portfolio UI -> profile, experience, skills, and project content.
    },
  ],

  githubStats: {
    username: 'Sabtain-Dev',
  },

  // Remove project IDs here to hide their cards; add IDs from projects to show them.
  featuredProjectIds: [
    'speech-to-text-pashto',
    'multimodal-ai-detection',
    'rag-chatbot',
    // 'lumeluxe-e-commerce-store',
    'e-commerce-website',
    // 'a-star-visualizer',
    // 'virtual-desktop-assistant',
    // 'web-development',
    // 'pytorch',
    // 'tensorflow',
    // 'artificial-intelligence',
    // 'video-caption-generator',
    // 'projects',
    // 'bank-management-system',
    // 'inventory-management-system',
    // 'food-delivery-system',
    // 'git-mastery',
    // 'portfolio',
  ],

  skills: {
    aiMachineLearning: {
      label: 'AI / MACHINE LEARNING',
      skills: [
        'Python',
        'Kaggle',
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