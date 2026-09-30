//src/data/projects.js

const projects = [
  {
    id: '01',
    title: 'Speech-to-Text Finetuning — Pashto',
    category: 'AI / ASR / FINE-TUNING',
    description:
      'An end-to-end automatic speech recognition system for Pakistani Pashto, built by fine-tuning Whisper-Small with LoRA and deployed through FastAPI and Streamlit.',
    stack: ['Whisper', 'LoRA / PEFT', 'FastAPI', 'Streamlit', 'Docker'],
    metrics: ['WER 43.83%', '5,000+ audio samples'],
    github: 'https://github.com/Sabtain-Dev/STT-Whisper-Pashto',
    model: 'https://huggingface.co/Sabtain-Dev/STT-Whisper-Pashto',
    space: 'https://huggingface.co/spaces/codewithjarair/Pashto-stt',
  },

  {
    id: '02',
    title: 'Lumeluxe RAG Chatbot',
    category: 'AI / RAG / PRODUCTION',
    description:
      'A production-oriented RAG chatbot using a live MongoDB product catalog, ChromaDB retrieval, grounded responses, conversation memory, and rate limiting.',
    stack: [
      'FastAPI',
      'ChromaDB',
      'MongoDB Atlas',
      'Groq',
      'BGE Embeddings',
      'Docker',
    ],
    metrics: ['Live product data', 'Conversation memory', 'Rate limiting'],
    github: 'https://github.com/Sabtain-Dev/RAG-Chatbot',
    demo: 'https://lumeluxe-chatbot.vercel.app/',
    video: 'https://youtu.be/tzwhiS8wivc',
  },

  {
    id: '03',
    title: 'Multimodal AI Content Detection Agent',
    category: 'AI / MULTIMODAL / DETECTION',
    description:
      'A multimodal detection system for potentially AI-generated text and images using pretrained models, sequential inference, normalization, and ensemble decision pipelines.',
    stack: [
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
      'https://github.com/Sabtain-Dev/multimodal-ai-content-detection-agent',
  },

  {
    id: '04',
    title: 'AI-Fashion — E-Commerce Website',
    category: 'WEB / E-COMMERCE / UI',
    description:
      'A frontend-focused e-commerce website featuring product browsing, personalized-fashion UI, authentication pages, and a multi-page shopping experience.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
    metrics: ['Multi-page UI', 'Product catalog', 'Authentication interface'],
    github: 'https://github.com/Sabtain-Dev/E-Commerse-Website',
    demo: 'https://sabtain-dev.github.io/E-Commerse-Website/',
  },
];

export default projects;