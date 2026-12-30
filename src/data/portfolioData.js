export const PERSONAL_INFO = {
  name: "Sreya Bondili",
  role: "Aspiring Software Developer",
  tagline:
    "Building practical solutions with Python, exploring AI, and continuously growing through code.",
  availability: "B.Tech CSE (2023–2027) · Open to Software Developer Roles",
  location: "Nellore, Andhra Pradesh, India",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    college: "NBKR Institute of Science & Technology, Tirupati",
    duration: "Sep 2023 – July 2027",
    cgpa: "CGPA: 8.5 / 10",
  },
  links: {
    github: "https://github.com/SreyaBondili",
    linkedin: "https://www.linkedin.com/in/sreya-bondili-411207305",
    email: "bsreya1610@gmail.com",
    phone: "+91 9398155598",
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_PARAGRAPHS = [
  "I am a Computer Science and Engineering student graduating in 2027 at NBKR Institute of Science and Technology, Tirupati (CGPA: 8.5 / 10), preparing to enter the software development industry.",
  "My primary focus is Python and core software development. I have hands-on experience building Python-based order processing systems, full-stack web applications, and strengthening my foundation in SQL and Data Structures and Algorithms (DSA).",
  "I am also deeply interested in AI application development—particularly Retrieval-Augmented Generation (RAG) systems using LangChain, FAISS, BM25, and Groq LLM—and enjoy applying what I learn to build practical, working software.",
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["Python", "SQL"],
  },
  {
    title: "Web Technologies",
    items: ["HTML5", "CSS3", "React.js"],
  },
  {
    title: "Backend & Frameworks",
    items: ["FastAPI", "Streamlit", "SQLAlchemy"],
  },
  {
    title: "AI Application Development",
    items: [
      "LangChain",
      "FAISS",
      "BM25",
      "Groq API",
      "Prompt Engineering",
      "Scikit-learn",
      "MLflow",
    ],
  },
  {
    title: "Databases",
    items: ["MySQL"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "Visual Studio Code", "PyCharm"],
  },
];

export const PROJECTS = {
  featured: {
    id: "shopsense",
    title: "ShopSense – Multi-Vendor E-Commerce Analytics Platform",
    context: "Infosys Springboard Virtual Intern · Oct 2026 – Dec 2026",
    summary:
      "A multi-vendor e-commerce analytics platform built to streamline marketplace operations and provide data-driven business insights.",
    problem:
      "Multi-vendor marketplaces need a unified way to coordinate vendor operations, product catalogs, inventory tracking, and sales forecasting without fragmenting data.",
    developed:
      "Implemented vendor management, product catalog, inventory tracking, role-based access control, interactive dashboards, and ML-based sales forecasting.",
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Streamlit",
      "MySQL",
      "Scikit-learn",
      "MLflow",
    ],
    features: [
      "Vendor management, product catalog, and inventory tracking",
      "Role-based access control for marketplace operations",
      "Analytics for sales, revenue, inventory, and vendor performance",
      "Interactive dashboards with ML-based sales forecasting",
    ],
    githubUrl: "https://github.com/SreyaBondili/ShopSense",
    liveUrl: "",
  },
  secondary: {
    id: "rag-chatbot",
    title: "Knowledge-Based RAG Chatbot",
    context: "AI Application Development",
    summary:
      "A Retrieval-Augmented Generation chatbot that answers natural-language queries from uploaded PDF documents with real-time streaming.",
    problem:
      "Searching through long PDFs manually is slow, while standard LLMs without document context can miss specific details.",
    developed:
      "Built an end-to-end RAG pipeline with hybrid retrieval (FAISS semantic search + BM25 keyword search), Hugging Face MiniLM embeddings, query preprocessing, and conversational chat history.",
    technologies: ["Python", "LangChain", "Streamlit", "FAISS", "BM25", "Groq API"],
    workflow: [
      "PDF Upload & Query Preprocessing",
      "Hugging Face MiniLM Embeddings",
      "Hybrid Retrieval (FAISS + BM25)",
      "Context-Grounded Groq LLM",
      "Real-Time Streaming & Chat History",
    ],
    githubUrl: "https://github.com/SreyaBondili/Knowledge-Based-RAG-Chatbot",
    liveUrl: "",
  },
  additional: [
    {
      id: "order-processing",
      title: "Order Processing and Sales Summary",
      context: "Python Development",
      summary:
        "A Python program to read and validate order data from text files, calculate product-wise sales summaries, and log invalid records.",
      technologies: ["Python", "File I/O", "Exception Handling", "Logging"],
      features: [
        "Dictionary-based aggregation for product quantities and sales amounts",
        "Exception handling and error logging for invalid order data",
        "Structured summary report generation",
      ],
      githubUrl:
        "https://github.com/SreyaBondili/Order-Processing-and-Sales-Summary-Using-Python",
    },
  ],
};

export const CERTIFICATIONS = [
  {
    name: "TCS iON Career Edge – AI Foundation",
    issuer: "Tata Consultancy Services",
    details: "Foundational concepts in Artificial Intelligence and its applications.",
    verificationUrl: "",
  },
  {
    name: "Python Programming",
    issuer: "Skill India Digital Hub in collaboration with Microsoft",
    details: "Core Python programming concepts and problem solving.",
    verificationUrl: "",
  },
  {
    name: "SQL for Beginners – MySQL & Database Design",
    issuer: "Scaler Topics",
    details: "Relational database design and SQL querying with MySQL.",
    verificationUrl: "",
  },
  {
    name: "Privacy and Security in Online Social Media",
    issuer: "NPTEL",
    details: "Coursework covering online privacy, security risks, and social media systems.",
    verificationUrl: "",
  },
  {
    name: "Winner – 13th JNTUA Inter-Collegiate Badminton Meet (2025–26)",
    issuer: "Representing N.B.K.R. Institute of Science & Technology",
    details: "Sports achievement.",
    verificationUrl: "",
  },
];
