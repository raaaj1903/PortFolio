export const portfolioData = {
  personalInfo: {
    name: "Raj Jaiswal",
    title: "Computer Science Graduate",
    specialty: "Data Analytics, Machine Learning & AI",
    tagline: "Turning Data into Intelligent Decisions.",
    bio: "I'm Raj Jaiswal, a Computer Science graduate focused on Data Analytics, Machine Learning, Python, SQL, Power BI, and AI. I build data-driven solutions that transform raw information into meaningful, actionable insights.",
    location: "India",
    email: "raj.jaiswal.dev@gmail.com",
    resumeUrl: "#", // Add link to PDF resume
    socials: {
      email: "mailto:raj.jaiswal.dev@gmail.com",
      linkedin: "https://linkedin.com/in/rajjaiswal",
      github: "https://github.com/rajjaiswal",
      kaggle: "https://kaggle.com/rajjaiswal",
      leetcode: "https://leetcode.com/rajjaiswal"
    }
  },
  
  stats: [
    { label: "Projects Completed", value: 12, suffix: "+" },
    { label: "Certifications", value: 8, suffix: "" },
    { label: "GitHub Contributions", value: 450, suffix: "+" },
    { label: "Technologies Learned", value: 15, suffix: "+" }
  ],

  about: {
    education: [
      {
        degree: "Bachelor of Technology in Computer Science & Engineering",
        institution: "Tech University",
        duration: "2022 - 2026",
        gpa: "8.7/10 CGPA",
        details: "Specialized in Artificial Intelligence, Neural Networks, Database Systems, and Advanced Statistics."
      }
    ],
    goals: "My career goal is to work at the intersection of business intelligence and machine learning. I aim to build high-performance pipelines that automate predictive forecasting, optimize sales architectures, and introduce cognitive AI models into standard operations.",
    passion: "I love exploring hidden correlations inside messy, real-world datasets. Finding patterns that tell stories, building clean dashboards that users love, and designing robust, mathematically sound models are what keep me coding every single day."
  },

  skills: [
    {
      category: "Programming",
      items: ["Python", "SQL", "C++", "JavaScript"]
    },
    {
      category: "Data Analytics",
      items: ["Pandas", "NumPy", "Matplotlib", "Power BI", "Excel"]
    },
    {
      category: "Machine Learning",
      items: [
        "Scikit-Learn",
        "TensorFlow",
        "Data Preprocessing",
        "Feature Engineering",
        "Model Evaluation"
      ]
    },
    {
      category: "Database",
      items: ["PostgreSQL", "MongoDB"]
    },
    {
      category: "Development",
      items: ["HTML", "CSS", "React", "Git", "GitHub"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Zomato Data Analysis",
      category: "Analytics",
      description: "Comprehensive exploratory data analysis on restaurants data. Uncovered rating factors, cuisine trends, and location demand using visual analytics.",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
      features: ["Correlation heatmaps", "Rating distribution plots", "Cuisine clustering analysis"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/zomato-data-analysis"
    },
    {
      id: 2,
      title: "Retail Sales Dashboard",
      category: "Analytics",
      description: "Interactive executive sales intelligence dashboard. Translates transactions into insights on revenue trends, customer segments, and geographic profits.",
      technologies: ["Power BI", "DAX", "SQL", "Excel", "Data Modeling"],
      features: ["YoY sales comparison metrics", "Dynamic KPI cards", "Drill-through category analyses"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/retail-sales-dashboard"
    },
    {
      id: 3,
      title: "Customer Churn Prediction",
      category: "Machine Learning",
      description: "Classification model predicting subscription churn probability. Evaluated XGBoost and Random Forest algorithms with custom feature engineering.",
      technologies: ["Python", "Scikit-Learn", "XGBoost", "Streamlit", "Matplotlib"],
      features: ["89% Recall accuracy score", "Feature importance metrics", "Live Streamlit inference panel"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/customer-churn"
    },
    {
      id: 4,
      title: "House Price Prediction",
      category: "Machine Learning",
      description: "Multivariate regression model predicting real estate listings. Implemented data preprocessing pipelines to handle missing features and collinearities.",
      technologies: ["Python", "NumPy", "Scikit-Learn", "Seaborn", "GridSearchCV"],
      features: ["Cross-validated R² of 0.85", "Box-Cox transformation", "Residual error analysis plots"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/house-price-prediction"
    },
    {
      id: 5,
      title: "Student Performance Prediction",
      category: "Machine Learning",
      description: "End-to-end regression model estimating academic outcomes. Integrates custom web form with modular model pipelines.",
      technologies: ["Python", "Flask", "Scikit-Learn", "HTML", "CSS", "Render"],
      features: ["Modular pipeline setup", "Standardized scaler transformer", "Real-time web form prediction"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/student-performance"
    },
    {
      id: 6,
      title: "AI Resume Analyzer",
      category: "AI & NLP",
      description: "Cognitive NLP parsing application. Compares resume PDFs against job descriptions, grading overlap scores and writing resume edit suggestions.",
      technologies: ["Python", "Streamlit", "PyPDF2", "NLTK", "OpenAI API"],
      features: ["TF-IDF keyword overlap calculation", "Semantic match scoring", "AI-suggested improvements summary"],
      liveUrl: "#",
      githubUrl: "https://github.com/rajjaiswal/ai-resume-analyzer"
    }
  ],

  experience: [
    {
      id: 1,
      role: "Machine Learning Intern",
      company: "Cognitive Labs",
      duration: "Jan 2026 - May 2026",
      details: [
        "Constructed custom text preprocessing pipelines for NLP sentiment models, improving classifier accuracy by 8%.",
        "Collaborated with backend engineers to deploy model weights on AWS Lambda serving 2,000+ daily API requests.",
        "Refined classification boundaries using custom SMOTE oversampling for highly imbalanced dataset ratios."
      ]
    },
    {
      id: 2,
      role: "Data Analyst Intern",
      company: "Apex Business Solutions",
      duration: "Aug 2025 - Dec 2025",
      details: [
        "Designed and published 3 key department Power BI dashboards, saving managers 6 hours of manual reports weekly.",
        "Authored optimized SQL aggregation queries for PostgreSQL, reducing reporting page load lag by 45%.",
        "Performed cohort retention and customer lifetime value metrics modeling on historical subscription logs."
      ]
    }
  ],

  certifications: [
    {
      id: 1,
      title: "Machine Learning Specialization",
      issuer: "DeepLearning.AI & Stanford University",
      date: "Dec 2025",
      badge: "DeepLearning.AI"
    },
    {
      id: 2,
      title: "Microsoft Certified: Power BI Data Analyst Associate",
      issuer: "Microsoft",
      date: "Oct 2025",
      badge: "Microsoft"
    },
    {
      id: 3,
      title: "Python for Data Science, AI & Development",
      issuer: "IBM",
      date: "Jul 2025",
      badge: "IBM"
    }
  ],

  achievements: [
    {
      id: 1,
      title: "Winner of Inter-College Datathon",
      detail: "Led a team of 3 to analyze municipal transit datasets and forecast rush-hour bottleneck delays using random forest regressions.",
      date: "2025"
    },
    {
      id: 2,
      title: "Top 5% in Kaggle Classification Challenge",
      detail: "Designed a multi-layer neural classifier for tabular customer metadata, achieving an AUC-ROC score of 0.941.",
      date: "2025"
    },
    {
      id: 3,
      title: "LeetCode: 200+ Problems Solved",
      detail: "Maintained a consistent solving habit, focusing on graph search algorithms, SQL optimization patterns, and dynamic programming.",
      date: "2024 - 2026"
    }
  ],

  testimonials: [
    {
      quote: "Raj possesses an exceptional ability to grasp complex mathematical concepts behind ML models. He restructured our text-cleansing pipeline, bringing speed and cleanliness to our analytics system.",
      author: "Dr. Ananya Sen",
      role: "Principal Data Scientist, Cognitive Labs"
    },
    {
      quote: "His Power BI reports are highly actionable and beautifully structured. Raj has a natural flair for design combined with rigorous SQL query skills, which is rare to find in engineering interns.",
      author: "Vikram Mehta",
      role: "Director of Analytics, Apex Business Solutions"
    },
    {
      quote: "Raj is a proactive problem solver. During our college hackathon, he quickly structured the data preprocessing and wrote the regressions that eventually won us the first place.",
      author: "Siddharth Verma",
      role: "Hackathon Team Lead & Classmate"
    }
  ]
};
