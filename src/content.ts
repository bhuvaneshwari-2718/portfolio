export const person = {
  name: 'Bhuvaneshwari M.', role: 'Java Full Stack Developer', location: 'Chennai, India',
  email: 'bhuvaneshwariraman02@gmail.com', linkedin: 'https://linkedin.com/in/bhuvaneshwari-m-webdeveloper',
  github: 'https://github.com/bhuvaneshwari-2718',
  summary: 'Building reliable and user-friendly applications across frontend interfaces, backend services and database systems.',
}
export const resumeUrl = import.meta.env.VITE_RESUME_URL ?? '/resume.pdf'
export const pages = [['Home','/'],['About','/about'],['Skills','/skills'],['Projects','/projects'],['Experience','/experience'],['Playground','/playground'],['Resume','/resume'],['Contact','/contact']] as const

export const projects = [
  {id:'retriova', name:'Retriova', title:'API Failure Simulation & Recovery Testing Platform', repo:'Retriova', screenshots:[['retriova-comparison','Recovery comparison showing unsafe and protected retry results'],['retriova-integration','Integration Hub with saved order test profiles']], category:'Full Stack', tags:['Java 21','Spring Boot','React.js','REST APIs','MySQL','MongoDB','JPA','Docker','JUnit','Vitest'],
    problem:'An API can commit an order even when its response never reaches the caller. A retry without idempotency can commit a second order.',
    solution:'Connect approved local applications and run controlled API failure and recovery experiments through a React and Spring Boot platform.',
    details:['MySQL-backed idempotent order processing','MongoDB event timelines','Six-service Docker stack','Demonstrated comparison: unsafe retries created two orders, while protected retries created one.'],
    contributions:'Built the React and Spring Boot experiment platform, implemented MySQL-backed order idempotency, and built the six-service Docker stack with MongoDB event timelines.',
    flow:['React frontend','Spring Boot REST API','MySQL orders','MongoDB events'], testing:'Backend and frontend verification with JUnit and Vitest.',
    lesson:'Separate the identity of a logical order from the identity of each HTTP attempt.'},
  {id:'ai-rep',name:'AI-REP',title:'AI-Powered Pharma-Doctor Engagement Platform',repo:'AI-REP',screenshots:[['ai-rep-login','AI-REP sign-in screen with doctor and company account options']],category:'AI / ML',tags:['React.js','JavaScript','FastAPI','PostgreSQL','REST APIs','LLM','RAG','FAISS'],
    problem:'Pharmaceutical teams and doctors need distinct interfaces for product, proposal and follow-up workflows.',
    solution:'Role-based React dashboards integrate FastAPI endpoints and PostgreSQL, with document interactions powered by LLMs, RAG and FAISS.',
    details:['Role-based dashboards for pharmaceutical teams and doctors','Product, proposal and follow-up workflows','Document retrieval and interaction'],
    contributions:'Developed role-based React dashboards, connected them to FastAPI endpoints and PostgreSQL, and supported document interactions powered by LLMs, RAG and FAISS.',
    flow:['React dashboards','FastAPI REST endpoints','PostgreSQL','LLM / RAG / FAISS'],lesson:'Design role-specific workflows around a shared API.'},
  {id:'anantivo-studio',name:'Anantivo Studio',title:'Responsive Web Development Portfolio',repo:'anantivo-portfolio',screenshots:[['anantivo-home','Anantivo Studio homepage'],['anantivo-work','Anantivo Studio project gallery with concept category filters']],category:'Frontend',tags:['React.js','Tailwind CSS','Vite','Responsive design','HTML5','CSS3'],
    problem:'Different industries need page layouts that present their content clearly across screen sizes.',
    solution:'A collection of responsive website concepts for healthcare, interior design, education and local businesses.',
    details:['Healthcare and education concepts','Interior design and local business concepts','Responsive layouts across screen sizes'],
    contributions:'Designed a responsive portfolio for website concepts across four industries.',
    flow:['Website concept','Responsive layout','Browser'],lesson:'Choose the layout and navigation around each site’s content.'},
  {id:'consequenceai',name:'ConsequenceAI',title:'AI-Powered Consequence Analysis Web App',repo:'ConsequenceAI',screenshots:[['consequenceai-scenario','ConsequenceAI scenario input and category selection'],['consequenceai-results','Structured consequences displayed as a sequence of result cards']],category:'AI / ML',tags:['React.js','JavaScript','Vite','REST APIs','OpenAI','Git','GitHub','Vercel'],
    problem:'Open-ended scenarios need a consistent way to collect context and present structured consequences.',
    solution:'A form-driven analysis interface with server-side OpenAI API integration and asynchronous feedback.',
    details:['Scenario input and category selection','Form validation and loading states','Structured AI-generated results','Vercel deployment'],
    contributions:'Built the responsive React interface, integrated the server-side OpenAI workflow, handled asynchronous states and deployed the app on Vercel.',
    flow:['React form','Server-side API','OpenAI','Structured results'],lesson:'Keep credentials server-side and show clearly when analysis is pending.'},
]
export const skillGroups = [
  ['Languages',['Java','JavaScript','Python','SQL','HTML5','CSS3']],
  ['Frontend',['React.js','Responsive design','Component-based UI','State handling']],
  ['Backend',['Spring Boot','REST APIs','Spring Data JPA','Hibernate','Flask','FastAPI']],
  ['Databases',['MySQL','MongoDB','PostgreSQL']],
  ['Tools & testing',['Docker','Maven','Git','GitHub','Vite','JUnit','Vitest','Vercel']],
] as const
export const skills = skillGroups.flatMap(([, items]) => [...items])
export const skillNotes: Record<string,string> = {
  Java:'JVM language for backend services and domain logic.',JavaScript:'Browser application logic and interactive interfaces.',Python:'Language used in backend workflows and data processing.',SQL:'Query language for relational data.',
  HTML5:'Semantic structure for web content.',CSS3:'Layout, styling and responsive presentation.',
  'React.js':'Component-based interfaces for dashboards, forms and workflows.', 'Responsive design':'Layouts that adapt across screen sizes.',
  'Component-based UI':'Reusable interface components with clear responsibilities.', 'State handling':'Keeping interface state in sync with user actions and API responses.',
  'Spring Boot':'Java framework for application services and REST endpoints.', 'REST APIs':'HTTP interfaces for exchanging data between services and clients.',
  'Spring Data JPA':'Repositories for relational persistence in Spring applications.', Hibernate:'ORM for mapping Java entities to relational tables.', Flask:'Python web framework used in internship backend workflows.', FastAPI:'Python framework for typed REST endpoints.',
  MySQL:'Relational persistence for Retriova orders.',MongoDB:'Document database used for event timelines.',PostgreSQL:'Relational storage for AI-REP.',
  Docker:'Containers for reproducible multi-service development.',Maven:'Java dependency management and build tooling.',Git:'Version control for tracking changes.',GitHub:'Repository hosting and collaboration.',Vite:'Development and build tooling for React.',JUnit:'Java test framework.',Vitest:'Frontend test runner.',Vercel:'Application deployment platform.',
}
export const career = [
  {label:'Internship',title:'Full Stack Intern',place:'BENX Solutions LLP',dates:'May 2025 – Sep 2025',lines:['Built React interfaces for a real-time faculty assessment portal.','Worked on interactive assessment workflows, timed tests and execution controls for supervised assessments.','Integrated React interfaces with Flask backend workflows.'], tags:['React.js','JavaScript','HTML','CSS','Python','Flask','MongoDB']},
  {label:'Education',title:'B.E. Computer Science and Engineering',place:'Sathyabama Institute of Science and Technology',dates:'2022 – 2026',lines:['CGPA: 7.3 / 10'],tags:[]},
  {label:'Training',title:'Professional training',place:'Besant Technologies · Tata / Forage',dates:'',lines:['Full Stack Development Course — Besant Technologies','Cybersecurity Analyst Job Simulation — Tata, Forage'],tags:[]},
]
export const modules = [
  {title:'Technology Lab',path:'/skills',description:'Explore the languages, frameworks and databases behind the work.'},
  {title:'Project Systems',path:'/projects',description:'Inspect four projects and the engineering decisions behind them.'},
  {title:'Career Journey',path:'/experience',description:'Follow the internship, education and training timeline.'},
  {title:'Engineering Playground',path:'/playground',description:'Simulate API retries and see how idempotency protects orders.'},
]
