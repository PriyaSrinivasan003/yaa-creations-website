export const company = {
  name: "Yaa Creations",
  tagline: "We Make IT Happen",
  url: "https://yaacreations.com",
  founded: 2019,
  description:
    "Yaa Creations is an AI-driven custom software development company serving healthcare, finance, retail and banking teams across India, Singapore and Canada.",
  phone: "+91 90801 85828",
  email: "info@yaacreations.com",
  salesEmail: "sales@yaacreations.com",
  hrEmail: "hr@yaacreations.com",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/yaa-creations/about/" },
    { label: "Instagram", href: "https://www.instagram.com/yaacreations.2019/" },
    { label: "Facebook", href: "https://www.facebook.com/YaaCreations.2017" },
  ],
};

export const offices = [
  {
    country: "India",
    role: "Development Center",
    lines: ["3rd Floor, Kendy Plaza, TVS Street, V.Nagar", "Rasipuram, Namakkal 637 408"],
    phone: "+91 90801 85828",
  },
  {
    country: "India",
    role: "Registered Office",
    lines: ["No.108 Marutham Paradise Apartment", "Urapakkam, Chennai 603210"],
  },
  { country: "Canada", role: "Sales", lines: [], phone: "+1 (819) 678-3604" },
  { country: "Singapore", role: "Sales", lines: [], phone: "+65 9380 1745" },
];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/#products" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Life at Yaa", href: "/gallery" },
];

export const stats = [
  { value: "100+", label: "Projects delivered" },
  { value: "95%", label: "Client satisfaction" },
  { value: "4+", label: "Major industry sectors" },
  { value: "2019", label: "Building software since" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  intro: string;
  groups: { title: string; items: string[] }[];
  process: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "ai-ml-development-services",
    title: "AI & Machine Learning",
    short: "Assistants, agents, vision and prediction built into the systems you already run.",
    headline: "Put intelligent automation to work",
    intro:
      "End-to-end AI and ML development that helps you make smarter decisions, automate complex processes and improve customer experience, from first model to production.",
    groups: [
      { title: "Custom AI solutions", items: ["Smart assistants", "Fraud detection", "Predictive modeling"] },
      { title: "Machine learning", items: ["Supervised models", "Unsupervised models", "Reinforcement learning"] },
      { title: "Language", items: ["Chatbots and voice", "Translation", "Sentiment analysis"] },
      { title: "Computer vision", items: ["Object detection", "Facial recognition", "Visual inspection"] },
      { title: "Predictive analytics", items: ["Demand forecasting", "Behavior prediction", "Outcome modeling"] },
      { title: "Integration and deployment", items: ["Model training", "Real-time serving", "Integration with your systems"] },
    ],
    process: ["Discovery", "Data readiness", "Prototype", "Evaluation", "Deployment", "Monitoring"],
    stack: ["OpenAI", "Gemini", "Llama", "LangChain", "LiteLLM", "Ollama", "TensorFlow", "FastAPI", "Apache Kafka", "Snowflake", "Databricks", "Docker"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short: "Enterprise platforms shaped around how your business actually works.",
    headline: "Turn your vision into working software",
    intro:
      "Tailored software that solves your specific challenges, improves operational efficiency and creates an advantage your competitors cannot buy off the shelf.",
    groups: [
      { title: "Enterprise applications", items: ["Business process optimization", "System integration", "Custom ERP and CRM"] },
      { title: "Web platforms", items: ["Responsive design", "Complex functionality", "Cloud-native architecture"] },
      { title: "Mobile", items: ["Native and cross-platform apps", "Enterprise mobility", "User-centric design"] },
      { title: "Legacy modernization", items: ["System assessment", "Low-disruption migration", "Speed and security upgrades"] },
    ],
    process: ["Discovery", "Strategy", "Development", "Testing", "Deployment", "Support"],
    stack: ["Java", "Python", ".NET", "Node.js", "React", "Angular", "Vue.js", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    short: "Secure, scalable web platforms, commerce and multi-tenant SaaS.",
    headline: "Web applications that scale with you",
    intro:
      "Robust web applications that drive growth, improve user experience and solve complex technical problems.",
    groups: [
      { title: "Enterprise web platforms", items: ["Process automation tools", "Integrations with existing systems", "Real-time dashboards"] },
      { title: "E-commerce", items: ["Custom online stores", "Payment gateway integration", "Customer management"] },
      { title: "SaaS", items: ["Multi-tenant architecture", "Subscription and billing", "High-performance infrastructure"] },
      { title: "Security and compliance", items: ["GDPR compliance", "Data protection standards", "Regular security audits"] },
    ],
    process: ["Discovery", "Prototyping", "Agile development", "Testing", "Deployment", "Support"],
    stack: ["React", "Angular", ".NET", "Node.js", "PHP", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    slug: "mobile-app-development-services",
    title: "Mobile App Development",
    short: "Native and cross-platform apps, from concept to app store launch.",
    headline: "Mobile experiences people return to",
    intro:
      "Creative design and solid engineering for apps that drive engagement, streamline operations and open new digital opportunities.",
    groups: [
      { title: "Native", items: ["iOS with Swift", "Android with Kotlin", "Platform-specific performance tuning"] },
      { title: "Cross-platform", items: ["React Native", "Flutter", "Xamarin"] },
      { title: "Enterprise mobility", items: ["Business process tools", "Backend integration", "Authentication and data protection"] },
    ],
    process: ["Deep discovery", "User-centric design", "Scalable architecture", "Launch", "Continuous improvement"],
    stack: ["Swift", "Kotlin", "React Native", "Flutter"],
  },
  {
    slug: "ui-ux-design-services",
    title: "UI/UX Design",
    short: "Research-led product design and design systems that convert.",
    headline: "Design that puts users first",
    intro:
      "We blend research, user psychology and visual craft to connect your brand with the people who use your product.",
    groups: [
      { title: "User experience", items: ["User research", "Journey mapping", "Interaction design", "Usability testing"] },
      { title: "User interface", items: ["Visual design", "Design systems", "Interactive prototypes", "Accessible interfaces"] },
      { title: "Product strategy", items: ["Conceptualization", "Design sprints", "Competitive analysis"] },
    ],
    process: ["Research", "Concept", "Prototype", "Validate", "Iterate"],
    stack: ["Wireframes", "Prototypes", "Journey maps", "Design systems", "Specifications"],
  },
  {
    slug: "software-maintenance-support-services",
    title: "Maintenance & Support",
    short: "24/7 monitoring, security patching and rapid issue resolution.",
    headline: "Keep critical systems running",
    intro:
      "Proactive maintenance that keeps your technology secure, fast and aligned with your business objectives.",
    groups: [
      { title: "System maintenance", items: ["24/7 health monitoring", "Performance optimization", "Preventive health checks"] },
      { title: "Technical support", items: ["Dedicated support team", "Phone, email and live chat", "Escalation protocols"] },
      { title: "Updates and patches", items: ["Security patches", "Version upgrades", "Compatibility checks"] },
      { title: "Cybersecurity", items: ["Threat detection", "Vulnerability assessments", "Compliance management"] },
    ],
    process: ["Assessment", "Strategy", "Monitoring", "Resolution", "Reporting"],
    stack: ["Automated alerts", "Predictive maintenance", "Change management"],
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    short: "Vetted engineers, designers and data specialists inside your team.",
    headline: "Scale your team without the overhead",
    intro:
      "Flexible, skill-matched professionals who integrate with your existing teams and match your culture.",
    groups: [
      { title: "Software", items: ["Full-stack, frontend and backend", "Mobile developers", "DevOps engineers"] },
      { title: "Design", items: ["UX/UI designers", "Product designers", "Design system experts"] },
      { title: "Quality", items: ["Manual and automation testers", "Performance testing", "Security testing"] },
      { title: "Cloud and infrastructure", items: ["Architects", "Cloud engineers", "Network security"] },
      { title: "Data and AI", items: ["Data scientists", "ML engineers", "BI analysts"] },
    ],
    process: ["Skill assessment", "Culture matching", "Onboarding", "Performance monitoring"],
    stack: ["Flexible engagement", "Rapid deployment"],
  },
];

export const products = [
  {
    name: "YaaConnect",
    kind: "AI-Powered HRMS",
    text: "Automate attendance, payroll and HR workflows with a smart, easy-to-use HR management system.",
    href: "https://yaaconnect.com/",
    features: ["Attendance", "Payroll", "HR workflows"],
  },
  {
    name: "DocMotez",
    kind: "Clinical & Healthcare Platform",
    text: "Manage patients, appointments and clinical operations with an all-in-one healthcare solution.",
    href: "https://docmotez.com/",
    features: ["Patients", "Appointments", "Clinical operations"],
  },
];

export const industries = [
  { name: "Healthcare", uses: "Telemedicine and patient management" },
  { name: "Finance & Banking", uses: "Mobile banking and investment platforms" },
  { name: "Retail", uses: "E-commerce and customer engagement" },
  { name: "Education", uses: "Learning and institution management" },
  { name: "Logistics", uses: "Shipment tracking and fleet management" },
  { name: "Hospitality", uses: "Booking and customer service" },
  { name: "Real Estate", uses: "Property listings and virtual tours" },
];

export const stack = [
  { group: "Frameworks", items: ["React", "Angular", ".NET", "Node.js"] },
  { group: "Cloud", items: ["AWS", "Azure", "Google Cloud"] },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "Data", items: ["MySQL", "MongoDB", "PostgreSQL"] },
  { group: "Languages", items: ["Java", "Python", "PHP", "JavaScript", "C#"] },
];

export const process = [
  { title: "Discover", text: "We learn your goals, users and workflows before proposing technology." },
  { title: "Design", text: "Prototypes you can click, so decisions happen before code is written." },
  { title: "Build", text: "Agile iterations with clear communication at every stage." },
  { title: "Scale", text: "Deployment, monitoring and support for long-term growth." },
];

export const gallery = [
  { src: "/team/pongal.jpg", w: 1600, h: 1200, caption: "Pongal celebration", tag: "Celebrations" },
  { src: "/team/launch.jpg", w: 1080, h: 1080, caption: "YaaConnect launch by Mr. Sivasankaran, Aircel founder", tag: "Milestones" },
  { src: "/team/new-year.jpg", w: 1600, h: 1200, caption: "New Year celebration", tag: "Celebrations" },
  { src: "/team/team.jpg", w: 1536, h: 1152, caption: "The Yaa Creations team", tag: "Team" },
  { src: "/team/anniversary.jpg", w: 1536, h: 1152, caption: "Anniversary celebration", tag: "Milestones" },
  { src: "/team/discussion.jpg", w: 960, h: 960, caption: "Group discussion on a project", tag: "Team" },
  { src: "/team/outing.jpg", w: 1536, h: 1152, caption: "Team outing", tag: "Team" },
  { src: "/team/mens-day.jpg", w: 960, h: 960, caption: "Men's Day celebration", tag: "Celebrations" },
  { src: "/team/lunch.jpg", w: 1536, h: 1152, caption: "Team lunch", tag: "Team" },
  { src: "/team/celebration.jpg", w: 1600, h: 766, caption: "Celebrating together", tag: "Celebrations" },
];
