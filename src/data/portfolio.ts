export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode' | 'email';
  label: string;
  href: string;
}

export interface StatCounter {
  id: string;
  label: string;
  value?: number;
  decimals?: number;
  suffix?: string;
  textValue?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  proficiency: number;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  doorTint: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
}

export const portfolioData = {
  person: {
    name: 'Koilada Ganesh',
    initials: 'KG',
    tagline: 'B.Tech AI & Data Science student building end-to-end ML systems.',
    roles: [
      'AI & ML Engineer',
      'Data Science Enthusiast',
      'Federated Learning Builder',
      'Full-Stack AI Developer',
    ],
    education: {
      degree: 'B.Tech in AI & Data Science (3rd Year)',
      institution: "Vignan's Institute of Information Technology, Visakhapatnam",
      cgpa: '8.99',
      cgpaNote: 'till 4th semester',
    },
    email: 'ganeshkoilada1247@gmail.com',
    // Shown only inside Contact section
    phone: '+91 8790627210',
    resumeUrl: '/Koilada_Ganesh_ML_Engineer_Resume.pdf',
    avatarUrl: '/images/ganesh-portrait.jpg',
    summary:
      'ML & AI builder focused on end-to-end predictive pipelines, AutoML, federated learning with differential privacy, explainable AI, and quantum-enhanced optimization — from raw data to deployed APIs.',
  },

  heroChips: ['DEEP LEARNING', 'COMPUTER VISION', 'FULL-STACK AI'],

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/koilada-ganesh-544a48323/',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Ganesh1247/',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Koilada_Ganesh/',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:ganeshkoilada1247@gmail.com',
    },
  ] as SocialLink[],

  stats: [
    { id: 'cgpa', label: 'CGPA (till 4th sem)', value: 8.99, decimals: 2, suffix: '' },
    { id: 'projects', label: 'Deployed AI Systems', value: 3, decimals: 0, suffix: '' },
    { id: 'ambassador', label: 'Campus Leadership', textValue: 'Google Student Ambassador' },
  ] as StatCounter[],

  skillCategories: [
    {
      id: 'languages',
      title: 'Languages',
      proficiency: 92,
      skills: ['Python', 'SQL', 'C', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      id: 'ml-dl-automl',
      title: 'ML, DL & AutoML',
      proficiency: 94,
      skills: ['Scikit-learn', 'XGBoost', 'PyTorch', 'LSTM', 'Optuna (HPO)', 'ROC-AUC / F1 / RMSE'],
    },
    {
      id: 'federated-quantum',
      title: 'Federated, Privacy & Quantum',
      proficiency: 88,
      skills: ['Flower', 'Opacus (DP)', 'Qiskit', 'Qiskit Aer', 'PennyLane (QAOA)'],
    },
    {
      id: 'data-xai',
      title: 'Data & Explainability',
      proficiency: 91,
      skills: ['Pandas', 'NumPy', 'SHAP', 'LIME', 'Feature Engineering'],
    },
    {
      id: 'viz-reporting',
      title: 'Visualization',
      proficiency: 86,
      skills: ['Matplotlib', 'Chart.js', 'Interactive Dashboards'],
    },
    {
      id: 'deployment-tools',
      title: 'Deployment, DB & Web',
      proficiency: 89,
      skills: ['FastAPI', 'Flask', 'PostgreSQL', 'SQLite', 'React', 'Vite', 'Three.js', 'AWS'],
    },
  ] as SkillCategory[],

  sphereSkillTags: [
    'Python',
    'PyTorch',
    'XGBoost',
    'Scikit-learn',
    'Optuna',
    'Flower',
    'Opacus',
    'Qiskit',
    'PennyLane',
    'SHAP',
    'LIME',
    'FastAPI',
    'Flask',
    'Pandas',
    'NumPy',
    'PostgreSQL',
    'TypeScript',
    'React',
    'Three.js',
    'Tailwind CSS',
    'SQL',
    'LSTM',
    'Git',
    'AWS',
  ],

  marqueeLogos: [
    'Python',
    'PyTorch',
    'Qiskit',
    'Flower',
    'Opacus',
    'Optuna',
    'XGBoost',
    'FastAPI',
    'Flask',
    'SHAP',
    'LIME',
    'PennyLane',
    'Pandas',
    'PostgreSQL',
    'Three.js',
    'React',
    'TypeScript',
  ],

  projects: [
    {
      id: 'qfedautoml',
      slug: 'qfedautoml',
      title: 'QFedAutoML',
      subtitle: 'Quantum Federated AutoML',
      summary:
        'End-to-end AutoML with Optuna HPO, Qiskit QAOA feature/client selection, Flower + Opacus privacy, SHAP/LIME & FastAPI.',
      doorTint: '#DCEEFF',
      tech: ['Python', 'FastAPI', 'XGBoost', 'Qiskit', 'Flower', 'Opacus', 'Optuna', 'SHAP'],
      githubUrl: 'https://github.com/Ganesh1247/QFedAutoML',
      liveUrl: 'https://qfedauto.web.app/',
    },
    {
      id: 'ecoglance',
      slug: 'ecoglance',
      title: 'EcoGlance',
      subtitle: 'Weather & AQI Forecasting',
      summary:
        'Hybrid LSTM + XGBoost trained on 10 years of data across 7 locations for 7-day hourly forecasts and AQI risk via Flask.',
      doorTint: '#DDF6E8',
      tech: ['Python', 'LSTM', 'XGBoost', 'Pandas', 'NumPy', 'Flask', 'SQL'],
      githubUrl: 'https://github.com/Ganesh1247/Visakhapatnam_Weather',
      liveUrl: 'https://ganeshkoilada-ecoglance.hf.space/login',
    },
    {
      id: 'medizen-ai',
      slug: 'medizen-ai',
      title: 'Medizen AI',
      subtitle: '3D Clinical Health Navigator',
      summary:
        'Multilingual 3D anatomy triage, 78-class PyTorch prescription CNN (92.56% Top-5), voice symptom map & SQL health vault.',
      doorTint: '#FCE2ED',
      tech: ['React 19', 'TypeScript', 'Three.js', 'PyTorch', 'Tesseract.js', 'Gemini', 'Express'],
      githubUrl: 'https://github.com/Ganesh1247/MediZen',
      liveUrl: 'https://medi-guide-self.vercel.app/',
    },
  ] as ProjectItem[],

  contactForm: {
    siteUrl: 'https://portfolio-three-wheat-xzjg709he2.vercel.app/',
    /** Optional Web3Forms access key (from web3forms.com) for instant zero-activation inbox delivery */
    web3formsAccessKey: 'df407c69-715a-4347-b7b5-24654cb9c4a3',
    /** Optional Formspree endpoint (e.g. 'https://formspree.io/f/your_form_id') */
    formspreeEndpoint: '',
  },
};
