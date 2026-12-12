export const person = {
  name: 'Bhuvaneshwari M', role: 'Java Full Stack Developer', location: 'Chennai, India',
  email: 'bhuvaneshwariraman02@gmail.com', linkedin: 'https://linkedin.com/in/bhuvaneshwari-m-webdeveloper',
  github: 'https://github.com/bhuvaneshwari-2718',
  summary: 'I build commerce and API reliability tools with Java 21, Spring Boot and React. My work covers responsive interfaces, transactional databases and event-driven services.',
}
export const resumeUrl = import.meta.env.VITE_RESUME_URL ?? '/resume.pdf?v=31baa0b546b4'
export const pages = [['Home','/'],['About','/about'],['Skills','/skills'],['Projects','/projects'],['Experience','/experience'],['Playground','/playground'],['Resume','/resume'],['Contact','/contact']] as const

export const projects = [
  {
    id:'fulvoryn', name:'Fulvoryn', title:'Intelligent Commerce & Fulfilment Orchestration Platform',
    repo:'Fulvoryn', category:'Full Stack', demo:'https://bhuvaneshwari-2718.github.io/Fulvoryn/',
    screenshots:[
      ['fulvoryn-lab-desktop','Fulfilment Lab · Allocation strategies'],
      ['fulvoryn-storefront','Customer storefront · Product catalogue'],
      ['fulvoryn-order-refund','Order history · Sandbox refund'],
      ['fulvoryn-warehouse','Warehouse · Shipment fulfilment'],
      ['fulvoryn-operations','Operations Control Tower'],
      ['fulvoryn-administration','Administration Console'],
    ],
    tags:['Java 21','Spring Boot','React.js','TypeScript','Spring Security','MySQL','Redis','Apache Kafka','Flyway','Docker','Spring Data JPA','Hibernate','REST APIs','Playwright','GitHub Actions'],
    problem:'A basket can span several warehouses. The cheapest route may miss the delivery deadline, and another customer could claim the same stock while payment is pending.',
    solution:'The Java allocation engine evaluates available inventory, shipping costs and delivery constraints. In the Fulfilment Lab, compare six strategies on the same simulated basket and inspect split shipments and shortages without changing store inventory.',
    contributions:'I built the storefront and checkout, connected the allocation engine to inventory reservations and implemented role-based workspaces for the teams that fulfil and monitor orders.',
    details:[
      'Customers browse products, check out and track shipments. Warehouse staff work on shipments assigned to their location.',
      'The Operations Control Tower connects order searches to allocation decisions, stock movements and low-stock alerts.',
      'The Administration Console manages accounts, products, warehouse settings and versions of the allocation policy.',
    ],
    flow:['React + TypeScript','Spring Boot + Security','MySQL outbox','Kafka → inbox'],
    architecture:[
      'Docker Compose runs the Nginx frontend, Spring Boot API, MySQL, Redis and Kafka. Nginx forwards API requests. Redis rate limits sign-in attempts and Spring Security checks roles and sessions.',
      'Flyway manages the MySQL schema. Checkout locks inventory rows and reserves stock in a transaction. Payment reconciliation converts approved sandbox reservations into shipments and releases stock on decline or expiry.',
      'The order transaction also writes an outbox record. After commit, a worker publishes it to Kafka. If delivery repeats, the consumer recognises the event ID in its durable inbox and skips the duplicate.',
    ],
    testing:'Automated checks cover the Java backend, commerce API and Playwright browser journeys through checkout and fulfilment.',
    lesson:'Checkout and the lab use the same allocation engine. Separate inventory inputs let me compare policies without reserving real stock.',
  },
  {id:'retriova', demo:'https://github.com/bhuvaneshwari-2718/Retriova/blob/main/docs/demo/retriova-demo.mp4', name:'Retriova', title:'API Failure Simulation & Recovery Testing Platform', repo:'Retriova', screenshots:[['retriova-comparison','Recovery comparison showing unsafe and protected retry results'],['retriova-integration','Integration Hub with saved order test profiles']], category:'Full Stack', tags:['Java 21','Spring Boot','React.js','REST APIs','MySQL','MongoDB','JPA','Docker','JUnit','Vitest'],
    problem:'An API can commit an order even when its response never reaches the caller. A retry without idempotency can commit a second order.',
    solution:'Connect approved local applications and run controlled API failure and recovery experiments through a React and Spring Boot platform.',
    details:['Concurrency control uses MySQL transactions and idempotency keys to prevent duplicate orders during simultaneous retries','MongoDB event timelines connect each attempt to the stored order IDs','Six-service Docker stack','Demonstrated comparison: unsafe retries created two orders, while protected retries created one.'],
    contributions:'Built the React and Spring Boot experiment platform, implemented MySQL-backed order idempotency, and built the six-service Docker stack with MongoDB event timelines.',
    flow:['React frontend','Spring Boot REST API','MySQL orders','MongoDB events'], testing:'Backend and frontend verification with JUnit and Vitest.',
    lesson:'Separate the identity of a logical order from the identity of each HTTP attempt.'},
  {id:'ai-rep',name:'AI-REP',title:'AI-Powered Pharma-Doctor Engagement Platform',repo:'AI-REP',screenshots:[['ai-rep-login','AI-REP sign-in screen with doctor and company account options']],category:'AI / ML',tags:['React.js','JavaScript','FastAPI','PostgreSQL','REST APIs','LLM','RAG','FAISS'],
    problem:'Pharmaceutical teams and doctors need distinct interfaces for product, proposal and follow-up workflows.',
    solution:'Role-based React dashboards integrate FastAPI endpoints and PostgreSQL, with document interactions powered by LLMs, RAG and FAISS.',
    details:['Role-based dashboards for pharmaceutical teams and doctors','Product, proposal and follow-up workflows','Document retrieval and interaction'],
    contributions:'Developed role-based React dashboards, connected them to FastAPI endpoints and PostgreSQL, and supported document interactions powered by LLMs, RAG and FAISS.',
    flow:['React dashboards','FastAPI REST endpoints','PostgreSQL','LLM / RAG / FAISS'],lesson:'Design role-specific workflows around a shared API.'},
  {id:'consequenceai',name:'ConsequenceAI',title:'AI-Powered Consequence Analysis Web App',repo:'ConsequenceAI',screenshots:[['consequenceai-scenario','ConsequenceAI scenario input and category selection'],['consequenceai-results','Structured consequences displayed as a sequence of result cards']],category:'AI / ML',tags:['React.js','JavaScript','Vite','REST APIs','OpenAI','Git','GitHub','Vercel'],
    problem:'Open-ended scenarios need a consistent way to collect context and present structured consequences.',
    solution:'A form-driven analysis interface with server-side OpenAI API integration and asynchronous feedback.',
    details:['Scenario input and category selection','Form validation and loading states','Structured AI-generated results','Vercel deployment'],
    contributions:'Built the responsive React interface, integrated the server-side OpenAI workflow, handled asynchronous states and deployed the app on Vercel.',
    flow:['React form','Server-side API','OpenAI','Structured results'],lesson:'Keep credentials server-side and show clearly when analysis is pending.'},
  {id:'anantivo-studio',name:'Anantivo Studio',title:'Frontend Design & Web Development Showcase',repo:'anantivo-portfolio',screenshots:[['anantivo-home','Anantivo Studio homepage'],['anantivo-work','Anantivo Studio project gallery with concept category filters']],category:'Frontend',tags:['React.js','Tailwind CSS','Vite','Responsive design','HTML5','CSS3'],
    problem:'Different industries need page layouts that present their content clearly across screen sizes.',
    solution:'A collection of responsive website concepts for healthcare, interior design, education and local businesses.',
    details:['Typography and spacing establish a visual hierarchy for each industry.','Distinct colour palettes and imagery give each concept its own identity.','Responsive grids adapt navigation and content to smaller screens.'],
    contributions:'I designed four industry-specific concepts, exploring how a healthcare site can prioritise clear service information while an interiors site gives photography more space.',
    flow:['Industry brief','Visual hierarchy','Type & colour','Responsive layout'],lesson:'Choose the layout and navigation around each site’s content.'},
]
export const skillGroups = [
  ['Languages',['Java','JavaScript','TypeScript','SQL','Python','HTML5','CSS3']],
  ['Frontend',['React.js','Responsive design','Component-based UI','State handling']],
  ['Backend',['Spring Boot','Spring Security','REST APIs','Spring Data JPA','Hibernate','Flask','FastAPI']],
  ['Databases & messaging',['MySQL','MongoDB','PostgreSQL','Redis','Apache Kafka','Flyway']],
  ['Tools & testing',['Docker','Maven','Git','GitHub','GitHub Actions','Vite','JUnit','Vitest','Playwright','Vercel']],
] as const
export const skills = skillGroups.flatMap(([, items]) => [...items])
export const skillNotes: Record<string,string> = {
  TypeScript:'Typed components and data contracts for the Fulvoryn storefront.',
  'Spring Security':'Role-based access for customers, warehouse staff, operations and administrators.',
  Redis:'Limits authentication attempts in Fulvoryn.',
  'Apache Kafka':'Delivers order events from the transactional outbox to a consumer that checks event IDs.',
  Flyway:'Versioned database migrations for the commerce schema.',
  'GitHub Actions':'Automated verification of project changes.',
  Playwright:'Browser tests for commerce workflows and portfolio navigation.',
  Java:'JVM language for backend services and domain logic.',JavaScript:'ES6+ browser application logic and interactive interfaces.',Python:'Language used in backend workflows and data processing.',SQL:'Query language for relational data.',
  HTML5:'Semantic structure for web content.',CSS3:'Layout, styling and responsive presentation.',
  'React.js':'Component-based interfaces for dashboards, forms and workflows.', 'Responsive design':'Layouts that adapt across screen sizes.',
  'Component-based UI':'Reusable interface components with clear responsibilities.', 'State handling':'Keeping interface state in sync with user actions and API responses.',
  'Spring Boot':'Java framework for application services and REST endpoints.', 'REST APIs':'HTTP interfaces for exchanging data between services and clients.',
  'Spring Data JPA':'Repositories for relational persistence in Spring applications.', Hibernate:'ORM for mapping Java entities to relational tables.', Flask:'Python web framework used in internship backend workflows.', FastAPI:'Python framework for typed REST endpoints.',
  MySQL:'Transactions for Fulvoryn inventory and Retriova order processing.',MongoDB:'Document database used for event timelines.',PostgreSQL:'Relational storage for AI-REP.',
  Docker:'Containers for reproducible multi-service development.',Maven:'Java dependency management and build tooling.',Git:'Version control for tracking changes.',GitHub:'Repository hosting and collaboration.',Vite:'Development and build tooling for React.',JUnit:'Java test framework.',Vitest:'Frontend test runner.',Vercel:'Application deployment platform.',
}
export const career = [
  {label:'Internship',title:'Full Stack Intern',place:'BENX Solutions LLP',dates:'May 2025 – Sep 2025',lines:['Built React interfaces for a real-time faculty assessment portal.','Implemented timed tests and execution controls for supervised on-campus assessments.','Integrated React interfaces with Flask backend workflows.'], tags:['React.js','JavaScript','HTML','CSS','Python','Flask','MongoDB']},
  {label:'Education',title:'B.E. Computer Science and Engineering',place:'Sathyabama Institute of Science and Technology',dates:'2022 – 2026',lines:['CGPA: 7.3 / 10'],tags:[]},
  {label:'Training',title:'Professional training',place:'Besant Technologies · Tata / Forage',dates:'',lines:['Full Stack Development Course — Besant Technologies','Cybersecurity Analyst Job Simulation — Tata, Forage'],tags:[]},
]
export const modules = [
  {title:'Technology Lab',path:'/skills',description:'Explore the languages, frameworks and databases behind the work.'},
  {title:'Project Systems',path:'/projects',description:'Inspect five projects and the engineering decisions behind them.'},
  {title:'Career Journey',path:'/experience',description:'Follow the internship, education and training timeline.'},
  {title:'Engineering Playground',path:'/playground',description:'Simulate API retries and see how idempotency protects orders.'},
]
