const mongoose = require("mongoose");
const dotenv = require("dotenv");
const InterviewQuestion = require("./models/InterviewQuestion");

dotenv.config();

const seedQuestions = [
  // Frontend Questions
  {
    role: "frontend",
    question: "What is React and what are its main features?",
    answer: "React is a JavaScript library for building user interfaces. Main features include:\n- Component-based architecture\n- Virtual DOM for efficient updates\n- Unidirectional data flow\n- JSX syntax\n- React Hooks for state management",
    difficulty: "easy",
  },
  {
    role: "frontend",
    question: "Explain the difference between state and props in React.",
    answer: "Props (properties) are passed from parent to child components and are read-only. They are immutable.\n\nState is data that belongs to a component and can change over time. When state changes, the component re-renders. State is managed using useState or useReducer hooks.",
    difficulty: "medium",
  },
  {
    role: "frontend",
    question: "What is the Virtual DOM and how does React use it?",
    answer: "Virtual DOM is a lightweight JavaScript representation of the real DOM. React uses it to:\n- Improve performance by minimizing direct DOM manipulation\n- Batch updates for efficiency\n- Compare previous and current states to update only what changed\n- Provide a declarative programming model",
    difficulty: "medium",
  },
  {
    role: "frontend",
    question: "How would you optimize a React application for performance?",
    answer: "Several optimization techniques:\n- Use React.memo for component memoization\n- Implement useMemo and useCallback for expensive computations\n- Code splitting with React.lazy and Suspense\n- Virtual scrolling for long lists\n- Avoid unnecessary re-renders\n- Optimize images and assets\n- Use production builds",
    difficulty: "hard",
  },
  // Backend Questions
  {
    role: "backend",
    question: "What is REST API and what are its principles?",
    answer: "REST (Representational State Transfer) is an architectural style for designing APIs. Principles:\n- Stateless: Each request contains all information needed\n- Client-Server architecture\n- Uniform interface\n- Resource-based URLs\n- HTTP methods (GET, POST, PUT, DELETE)\n- JSON/XML data format",
    difficulty: "easy",
  },
  {
    role: "backend",
    question: "Explain database indexing and why it's important.",
    answer: "Database indexing is a data structure that improves data retrieval speed. Benefits:\n- Faster query execution\n- Reduced disk I/O\n- Efficient sorting\n\nTypes include B-tree, hash, and composite indexes. Trade-off: indexes use additional storage and slow down write operations.",
    difficulty: "medium",
  },
  {
    role: "backend",
    question: "What is the difference between SQL and NoSQL databases?",
    answer: "SQL (Relational):\n- Structured schema\n- ACID properties\n- Vertical scaling\n- Examples: MySQL, PostgreSQL\n\nNoSQL:\n- Flexible schema\n- Horizontal scaling\n- Better for large-scale data\n- Examples: MongoDB, Redis, Cassandra",
    difficulty: "medium",
  },
  {
    role: "backend",
    question: "How do you handle authentication and authorization in a backend system?",
    answer: "Authentication verifies user identity (login). Authorization determines what users can access.\n\nCommon approaches:\n- JWT tokens for stateless authentication\n- OAuth 2.0 for third-party login\n- Session-based authentication\n- Role-based access control (RBAC)\n- API keys for service-to-service communication",
    difficulty: "hard",
  },
  // Full Stack Questions
  {
    role: "fullstack",
    question: "Explain the full-stack development workflow from frontend to backend.",
    answer: "1. Frontend sends HTTP request\n2. Request routed through API gateway/load balancer\n3. Backend validates and processes request\n4. Database query executed\n5. Response sent back to frontend\n6. Frontend updates UI with data\n\nKey considerations: error handling, security, caching, optimization.",
    difficulty: "easy",
  },
  {
    role: "fullstack",
    question: "How would you design a scalable web application architecture?",
    answer: "Components:\n- Load balancers for traffic distribution\n- Multiple application servers (horizontal scaling)\n- Database replication (read replicas)\n- Caching layer (Redis)\n- CDN for static assets\n- Message queues for async processing\n- Microservices architecture for large apps\n- Containerization with Docker",
    difficulty: "hard",
  },
  {
    role: "fullstack",
    question: "What is the difference between server-side rendering (SSR) and client-side rendering (CSR)?",
    answer: "SSR:\n- HTML generated on server\n- Better SEO\n- Faster initial load\n- Examples: Next.js, Nuxt.js\n\nCSR:\n- HTML generated in browser\n- Better interactivity\n- Requires JavaScript\n- Examples: React, Vue (SPA mode)\n\nModern approach: Hybrid rendering with Next.js for optimal performance.",
    difficulty: "medium",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/hiremate");
    console.log("✅ Connected to MongoDB");

    await InterviewQuestion.deleteMany({});
    console.log("🗑️  Cleared existing questions");

    await InterviewQuestion.insertMany(seedQuestions);
    console.log(`✅ Seeded ${seedQuestions.length} interview questions`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();

