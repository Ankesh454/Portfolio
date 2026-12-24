/* Personal Portfolio Configuration for Ankesh Kumar */
window.PORTFOLIO = {
  name: 'Ankesh Kumar',
  firstName: 'Ankesh Kumar',
  role: 'Full-Stack Developer | AI/ML Engineer',
  intro: 'I am a B.Tech student passionate about Full-Stack Development and Artificial Intelligence. I build intelligent web applications using modern frontend and backend technologies, machine learning, large language models, and Retrieval-Augmented Generation. I enjoy developing practical solutions that combine software engineering with AI.',
  location: 'Kurukshetra, India',
  email: '',
  accent: '#ed2444',
  portrait: new URL('./assets/Centered Studio Portrait of a Bearded Man.png', import.meta.url).href,
  openingPortrait: new URL('./assets/portrait.svg', import.meta.url).href,
  alternatePortrait: '',
  links: {
    whatsapp: '',
    instagram: '',
    linkedin: 'https://www.linkedin.com/in/ankesh-kumar-8aa898374/',
    github: 'https://github.com/Ankesh454'
  },
  resume: '',
  about: 'I am a 4th-year B.Tech student at Kurukshetra University focused on Full-Stack Development, Machine Learning, and Generative AI. I build full-stack web applications, AI-powered tools, and computer vision systems, with hands-on experience designing RAG-based research assistants, transformer-based embedding pipelines, REST APIs, modular backend services, and authenticated document management systems.',
  services: [
    {
      title: 'Full-Stack Web Development',
      detail: 'Architecting and building responsive, complete web applications using React, Node.js, Express.js, and MongoDB.'
    },
    {
      title: 'Frontend Engineering',
      detail: 'Crafting responsive, intuitive, and accessible user interfaces with clean HTML, CSS, modern JavaScript, and React.'
    },
    {
      title: 'Backend & API Architecture',
      detail: 'Designing secure RESTful APIs, scalable database schemas, and robust server-side logic with Node.js and Express.'
    },
    {
      title: 'AI & Machine Learning',
      detail: 'Developing intelligent applications and computer vision solutions using Python and modern machine learning techniques.'
    }
  ],
  projects: [
    {
      title: 'ResearchPILOT',
      category: 'Generative AI / Full-Stack Application',
      description: 'An intelligent research assistant that enables users to interact with PDF documents using Retrieval-Augmented Generation, semantic search, and large language models.',
      modalDescription: 'An AI-powered research and document intelligence platform that combines transformer-based embeddings, semantic retrieval, and large language models to help users explore, summarize, and interact with research papers and PDF documents.',
      stack: [
        'React.js',
        'Node.js',
        'Express.js',
        'Python',
        'FastAPI',
        'PyTorch',
        'Sentence Transformers',
        'ChromaDB',
        'MongoDB Atlas',
        'Cloudinary',
        'OpenRouter',
        'RAG',
        'JWT'
      ],
      features: [
        'Context-aware document question answering using RAG.',
        'Semantic similarity search with 384-dimensional text embeddings.',
        'Automated PDF extraction, text chunking, and vector indexing.',
        'Transformer-based embeddings using all-MiniLM-L6-v2.',
        'Modular architecture with an Express backend and independent FastAPI AI service.',
        'LLM-based document summarization and source-aware responses.',
        'JWT authentication with HTTP-only cookies and user-specific document access.',
        'Cloud-based PDF storage and persistent vector storage.'
      ],
      demo: 'https://frontend-two-pink-64.vercel.app/',
      github: 'https://github.com/Ankesh454/research-pilot',
      accent: '#7c8cff',
      gradient: 'radial-gradient(ellipse at 100% 0%, rgba(99, 102, 241, 0.36), transparent 65%), radial-gradient(ellipse at 0% 100%, rgba(124, 58, 237, 0.22), transparent 60%), linear-gradient(135deg, #12152b, #101018)'
    },
    {
      title: 'Samarpan Foundation NGO',
      category: 'Full-Stack Web Application',
      description: 'An NGO management and donation platform designed to support organizational activities and facilitate donations.',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      features: [
        'Organizational management & donation platform',
        'Secure contribution and donation workflow',
        'Administrative controls & activity announcements',
        'Responsive user experience across all devices'
      ],
      demo: '',
      github: 'https://github.com/Ankesh454/NGO',
      accent: '#6ee7b7'
    },
    {
      title: 'Travelora',
      category: 'Full-Stack Web Application',
      description: 'A travel booking and planning platform designed to help users explore destinations and plan trips.',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mapbox GL'],
      features: [
        'Destination exploration and trip planning',
        'Interactive Mapbox geographic search & locations',
        'Listing management, reviews & booking flows',
        'Secure user authentication and session management'
      ],
      demo: '',
      github: 'https://github.com/Ankesh454/Airbnb-clone',
      accent: '#ffc078'
    },
    {
      title: 'Snap AI Attendance',
      category: 'AI / Computer Vision',
      description: 'An AI-powered attendance management system using facial recognition to simplify attendance tracking.',
      stack: ['Python', 'Machine Learning', 'OpenCV', 'Streamlit'],
      features: [
        'Facial recognition-driven automated attendance tracking',
        'Real-time face detection & student verification',
        'Streamlined check-in logging and database records',
        'Interactive Streamlit management dashboard'
      ],
      demo: '',
      github: 'https://github.com/Ankesh454/Ai-Attendance-System',
      accent: '#c4a4ff'
    },
    {
      title: 'Life Connect',
      category: 'Full-Stack Web Application',
      description: 'A blood donation platform designed to connect blood donors with people who need blood.',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      features: [
        'Direct blood donor-to-recipient matching system',
        'Urgent emergency blood request broadcasts',
        'Location-based donor availability search',
        'Secure communication and verification'
      ],
      demo: '',
      github: 'https://github.com/Ankesh454/blood_connect',
      accent: '#e52b48'
    }
  ],
  skillCategories: [
    {
      category: 'Programming Languages',
      items: ['JavaScript', 'Python', 'C++', 'Data Structures & Algorithms (DSA)']
    },
    {
      category: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Responsive Web Design']
    },
    {
      category: 'Backend Development',
      items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Authentication & Authorization']
    },
    {
      category: 'Artificial Intelligence & Machine Learning',
      items: ['Machine Learning', 'Deep Learning', 'PyTorch', 'Computer Vision', 'Natural Language Processing']
    },
    {
      category: 'Generative AI & LLMs',
      items: [
        'Large Language Models',
        'Transformer Architecture',
        'Retrieval-Augmented Generation',
        'Sentence Transformers',
        'Text Embeddings',
        'Semantic Search',
        'Prompt Engineering',
        'LLM API Integration'
      ]
    },
    {
      category: 'Databases & Cloud Storage',
      items: ['MongoDB', 'MongoDB Atlas', 'ChromaDB', 'Qdrant', 'Vector Databases', 'Cloudinary']
    },
    {
      category: 'Developer Tools & Deployment',
      items: ['Git', 'GitHub', 'Postman', 'Vercel']
    },
    {
      category: 'Application Security',
      items: [
        'JWT Authentication',
        'HTTP-only Cookies',
        'API Key Authentication',
        'Protected API Routes',
        'Environment Variable Management'
      ]
    }
  ],
  skills: [
    'React.js',
    'Node.js',
    'Express.js',
    'FastAPI',
    'Python',
    'PyTorch',
    'RAG',
    'Sentence Transformers',
    'ChromaDB',
    'MongoDB Atlas',
    'JavaScript',
    'C++',
    'Data Structures & Algorithms (DSA)'
  ],
  journey: [
    {
      title: 'Computer Science Foundation',
      period: 'Kurukshetra University',
      detail: 'Pursuing B.Tech, building strong fundamentals in computer science,Data Structures and Algorithms with C++, and exploring system fundamentals.'
    },
    {
      title: 'Full-Stack Web Engineering',
      period: 'MERN Stack Applications',
      detail: 'Building scalable web platforms using MongoDB, Express.js, React, and Node.js for real-world platforms including NGO management, blood donation matching, and travel planning.'
    },
    {
      title: 'Intelligent Systems & AI/ML',
      period: 'Current Exploration',
      detail: 'Diving into artificial intelligence, computer vision, and machine learning with Python to develop intelligent solutions such as facial recognition attendance systems.'
    }
  ],
  milestones: [],
  education: [
    {
      school: 'Kurukshetra University',
      degree: 'Bachelor of Technology (B.Tech)',
      period: '4th Year'
    }
  ],
  credentials: []
};
