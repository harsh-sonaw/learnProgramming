// Generated comprehensive Software Engineering curriculum, architecture models and flowcharts
export type StageName =
  | 'SDLC & Requirements'
  | 'Architecture & Design'
  | 'Patterns & Clean Code'
  | 'Security & DevSecOps'
  | 'Testing & QA'
  | 'DevOps, SRE & Operations';

export interface EngineeringLesson {
  id: string;
  stage: StageName;
  title: string;
  summary: string;
  explanation: string;
  takeaways: string[];
  practice: string;
  referenceIds: string[];
  realWorldExample?: string;
  commonPitfalls?: string[];
  youtubeUrl: string;
  youtubeVideoId: string;
  videoChannel?: string;
}

export interface ProjectNode {
  id: string;
  label: string;
  kind: 'folder' | 'file';
  explanation: string;
  codePreview?: string;
  architecturalRules?: {
    whatBelongs: string;
    whatDoesNot: string;
  };
  children?: ProjectNode[];
}

export interface ProjectStructureModel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  root: ProjectNode;
}

export interface FlowNode {
  id: string;
  label: string;
  kind: 'start' | 'process' | 'decision' | 'end';
  explanation: string;
  dataContract?: string;
  edgeCases?: string;
  codeSnippet?: string;
}

export interface FlowScenario {
  id: string;
  name: string;
  description: string;
  activePath: string[];
  resultType: 'success' | 'warning' | 'error' | 'info';
  resultText: string;
}

export interface InteractiveFlowchart {
  id: string;
  name: string;
  category: string;
  description: string;
  nodes: FlowNode[];
  connections: { from: string; to: string; label?: string }[];
  scenarios: FlowScenario[];
}

export interface StrideThreatItem {
  letter: 'S' | 'T' | 'R' | 'I' | 'D' | 'E';
  name: string;
  threatCategory: string;
  definition: string;
  attackVector: string;
  defensiveControls: string[];
  verificationTest: string;
}

export interface ArchitectureTier {
  id: string;
  name: string;
  role: string;
  techStack: string[];
  failureModes: string;
  scalingStrategy: string;
  securityBoundary: string;
}

export interface EngineeringReference {
  id: string;
  title: string;
  publisher: string;
  href: string;
  note: string;
}

export interface SecurityComponent {
  id: string;
  label: string;
  zone: 'External' | 'Trust boundary' | 'Service';
  explanation: string;
  controls: string[];
}

export interface DeliveryStage {
  id: string;
  label: string;
  explanation: string;
  controls: string[];
}

export const ENGINEERING_STAGES = [
  {
    "title": "SDLC & Requirements",
    "description": "Software lifecycles, Agile/Scrum processes, user stories, and requirements specifications."
  },
  {
    "title": "Architecture & Design",
    "description": "System design, microservices, distributed systems, APIs, event streaming, and databases."
  },
  {
    "title": "Patterns & Clean Code",
    "description": "SOLID principles, Gang of Four design patterns, refactoring, and clean project structures."
  },
  {
    "title": "Security & DevSecOps",
    "description": "Threat modeling (STRIDE), OWASP Top 10, AuthN/AuthZ (OAuth2/PKCE), and software supply chain."
  },
  {
    "title": "Testing & QA",
    "description": "The testing pyramid, TDD/BDD, test doubles, performance profiling, and chaos engineering."
  },
  {
    "title": "DevOps, SRE & Operations",
    "description": "Git workflows, CI/CD pipelines, Docker/K8s, canary rollouts, SRE SLOs, and incident response."
  }
] as const;

export const ENGINEERING_LESSONS: EngineeringLesson[] = [
  {
    "id": "sdlc-methodologies",
    "stage": "SDLC & Requirements",
    "title": "SDLC & Engineering Methodologies",
    "summary": "Compare Waterfall, Agile, Scrum, Kanban, Extreme Programming (XP), and Shape Up.",
    "explanation": "A software development lifecycle defines how teams plan, build, verify, and deliver software. Waterfall enforces sequential phases suitable for fixed, safety-critical contracts. Modern web and cloud teams adopt Agile (Scrum or Kanban) for fast feedback loops and iterative delivery. Extreme Programming (XP) introduces pair programming, continuous refactoring, and test-first design, while Shape Up balances dual-track discovery and fixed-time betting cycles.",
    "takeaways": [
      "Choose process based on uncertainty and risk, not dogma",
      "Scrum uses timeboxed sprints, while Kanban optimizes continuous flow and WIP limits",
      "XP practices (TDD, pairing, CI) maintain code health across all Agile variants"
    ],
    "practice": "Map out a 2-week sprint lifecycle for a feature including backlog grooming, estimation (planning poker), daily standup, demo, and retrospective.",
    "realWorldExample": "Spotify model squads and Basecamp Shape Up 6-week cycles balancing discovery and execution.",
    "commonPitfalls": [
      "Waterfall disguised as Agile (Scrum-fall)",
      "Ignoring WIP limits in Kanban",
      "Skipping retrospectives or failing to act on findings"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Neso+Academy+Software+Engineering+SDLC+Agile+Scrum+Kanban+XP+Waterfall",
    "youtubeVideoId": "WjwEh15M5Rw",
    "videoChannel": "Neso Academy / Edureka"
  },
  {
    "id": "requirements-engineering",
    "stage": "SDLC & Requirements",
    "title": "Requirements Engineering, User Stories & BDD",
    "summary": "Elicit, analyze, specify, and validate functional and non-functional requirements (FURPS+).",
    "explanation": "Requirements bridge user problems with technical execution. Distinguish functional requirements (what the system does) from non-functional requirements / quality attributes (performance, reliability, security, accessibility using ISO/IEC 25010 or FURPS+). Write user stories from persona viewpoints with observable Given-When-Then (Gherkin/BDD) acceptance criteria to eliminate ambiguity before writing code.",
    "takeaways": [
      "Document non-functional requirements (SLOs, data privacy, latency) alongside functional needs",
      "Use Given-When-Then acceptance criteria that can be directly automated into BDD tests",
      "Separate the problem space (what users need) from the solution space (how code implements it)"
    ],
    "practice": "Write a comprehensive Software Requirements Specification (SRS) slice for a multi-tenant payment checkout with FURPS+ non-functional criteria.",
    "realWorldExample": "Stripe API documentation starting from user journeys and explicit idempotent transaction guarantees.",
    "commonPitfalls": [
      "Writing technical tasks instead of user value in stories",
      "Vague acceptance criteria like \"must be fast\"",
      "Omitting error states and abuse cases"
    ],
    "referenceIds": [
      "dora",
      "owasp-asvs"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Requirements+Engineering+User+Stories+BDD+Dave+Farley+Software+Engineering",
    "youtubeVideoId": "KP0U3I-f9-Y",
    "videoChannel": "Dave Farley - Continuous Delivery"
  },
  {
    "id": "system-modeling-uml",
    "stage": "SDLC & Requirements",
    "title": "System Modeling, Flowcharts & UML",
    "summary": "Communicate structure and behavior visually using Flowcharts, Sequence, and Activity diagrams.",
    "explanation": "Visual modeling prevents misaligned architectural assumptions. ANSI flowcharts map algorithmic control flow with standard symbols (start/end oval, process rectangle, decision diamond). UML Sequence Diagrams model temporal message exchanges between actors, gateways, services, and databases. Use C4 models (Context, Container, Component, Code) for multi-scale system architecture and accompany major architectural choices with Architecture Decision Records (ADRs).",
    "takeaways": [
      "Standardize on ANSI symbols for flowcharts and UML for multi-actor message flows",
      "Use UML sequence diagrams to expose async delays, timeouts, and distributed failure points",
      "Pair architectural diagrams with lightweight ADRs stored in version control"
    ],
    "practice": "Draft a sequence diagram and flowchart for a user password reset flow covering rate-limiting, secure token generation, email dispatch, and token expiration.",
    "realWorldExample": "AWS Architecture Center reference diagrams and GitHub Architecture Decision Records.",
    "commonPitfalls": [
      "Creating out-of-date diagrams that diverge from code",
      "Over-complicating diagrams with low-level implementation details",
      "Not labeling failure branches in decision diamonds"
    ],
    "referenceIds": [
      "threat-modeling",
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Derek+Banas+UML+Flowcharts+Class+Sequence+ERD+Diagrams",
    "youtubeVideoId": "cxG-qWthxt4",
    "videoChannel": "Derek Banas"
  },
  {
    "id": "architecture-styles",
    "stage": "Architecture & Design",
    "title": "Architecture Styles: Monolith to Microservices",
    "summary": "Evaluate Monoliths, Modular Monoliths, Microservices, and Event-Driven architectures.",
    "explanation": "Architecture is the set of design choices that are expensive to change. A Monolith provides simplicity, fast in-memory calls, and unified deployment. A Modular Monolith enforces strict module boundaries without network latency. Microservices decouple deployment velocity and technology stacks at the cost of network latency, distributed state, eventual consistency, and operational complexity. Choose based on team topology (Conway's Law) and domain complexity.",
    "takeaways": [
      "Start with a Modular Monolith unless organizational size mandates independent deployments",
      "Microservices trade code complexity for distributed operational complexity",
      "Enforce explicit bounded contexts and domain boundaries regardless of deployment topology"
    ],
    "practice": "Write an ADR evaluating whether to decompose an e-commerce order service into microservices, analyzing data consistency, network latency, and operational cost.",
    "realWorldExample": "Shopify's journey scaling a massive Modular Monolith in Ruby on Rails alongside targeted microservices.",
    "commonPitfalls": [
      "Distributed monolith (tightly coupled microservices sharing a database)",
      "Decomposing services before understanding domain boundaries",
      "Underestimating distributed tracing and network failure modes"
    ],
    "referenceIds": [
      "dora",
      "sre-slo"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=X332xtfQs5M",
    "youtubeVideoId": "X332xtfQs5M",
    "videoChannel": "NDC Conferences - Layla Porter"
  },
  {
    "id": "distributed-systems",
    "stage": "Architecture & Design",
    "title": "Distributed Systems Foundations, CAP & Consistency",
    "summary": "Navigate the CAP theorem, PACELC, network partitions, and distributed consensus.",
    "explanation": "Distributed systems run across multiple nodes communicating over an unreliable network. The CAP Theorem states that in the presence of a network partition (P), a distributed system must choose between Availability (A) or Consistency (C). The PACELC theorem extends this: even when operating normally without partitions (E), trade-offs exist between Latency (L) and Consistency (C). Understand ACID (strong consistency) vs BASE (eventual consistency) and consensus algorithms like Raft and Paxos.",
    "takeaways": [
      "The network is fundamentally unreliable (Fallacies of Distributed Computing)",
      "Under network partition, you must deliberately choose availability or consistency",
      "Design for eventual consistency and idempotent reconciliation in distributed workflows"
    ],
    "practice": "Analyze a distributed inventory counter under network partition: design a solution using CRDTs or pessimistic distributed locks with TTLs.",
    "realWorldExample": "Amazon DynamoDB tuning between strong consistency and eventual consistency reads for 50% cost savings.",
    "commonPitfalls": [
      "Assuming zero-latency network calls",
      "Assuming clocks across machines are synchronized (clock skew)",
      "Using distributed transactions (2-Phase Commit) across high-throughput web services"
    ],
    "referenceIds": [
      "sre-slo",
      "sre-monitoring"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=MIT+Distributed+Systems+CAP+PACELC+Consensus+Lecture",
    "youtubeVideoId": "cQP8WApzIQQ",
    "videoChannel": "MIT 6.824: Distributed Systems"
  },
  {
    "id": "api-design-contracts",
    "stage": "Architecture & Design",
    "title": "API Protocols, REST, GraphQL, gRPC & Contracts",
    "summary": "Select and design API protocols with robust versioning, idempotency, and OpenAPI schemas.",
    "explanation": "APIs define technical contracts between software boundaries. REST uses standard HTTP verbs, status codes, and JSON schemas (following Richardson Maturity Model). GraphQL provides flexible, client-driven querying to prevent over-fetching on mobile devices. gRPC uses HTTP/2 multiplexing and Protocol Buffers for high-throughput, low-latency inter-service communication. Design every mutating POST/PUT with Idempotency-Key headers to guarantee safe client retries.",
    "takeaways": [
      "Use REST/JSON for public client APIs and gRPC/Protobuf for internal microservice communication",
      "Implement Idempotency-Key handling on all state-mutating payment and order endpoints",
      "Define OpenAPI/Swagger specifications as the single source of truth for contract testing"
    ],
    "practice": "Design a RESTful API specification for a banking transfer with idempotency keys, pagination (cursor-based), error envelopes, and rate-limit headers.",
    "realWorldExample": "Stripe's API design standards with deterministic error objects and Idempotency-Key headers.",
    "commonPitfalls": [
      "Using 200 OK for errors with { status: \"fail\" } in response payload",
      "Breaking client compatibility with unannounced breaking schema changes",
      "Offset pagination on rapidly updating datasets causing duplicate/skipped items"
    ],
    "referenceIds": [
      "owasp-asvs",
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=7iHl71nt49o",
    "youtubeVideoId": "7iHl71nt49o",
    "videoChannel": "Hayk Simonyan"
  },
  {
    "id": "event-driven-messaging",
    "stage": "Architecture & Design",
    "title": "Event-Driven Architecture & Message Brokers",
    "summary": "Decouple systems with Kafka, RabbitMQ, Outbox pattern, and Saga distributed workflows.",
    "explanation": "Event-Driven Architecture (EDA) replaces synchronous blocking RPC with asynchronous message streaming. Message brokers like RabbitMQ handle smart routing and task queues, while distributed commit logs like Apache Kafka excel at high-throughput event sourcing. Use the Transactional Outbox pattern to atomically commit database changes and publish domain events. Orchestrate multi-step distributed transactions using the Saga pattern (Choreography or Orchestration) with compensating transactions.",
    "takeaways": [
      "Transactional Outbox prevents the dual-write problem between database and message broker",
      "Consumers must be idempotent to safely handle duplicate message delivery (at-least-once)",
      "Use Sagas with compensating actions instead of distributed locking for multi-service transactions"
    ],
    "practice": "Design a food delivery order fulfillment saga with compensating transactions when rider assignment fails or payment is declined.",
    "realWorldExample": "Uber's event-driven trip dispatcher processing millions of concurrent location and matching events with Kafka.",
    "commonPitfalls": [
      "Dual-write race conditions without Outbox pattern",
      "Lack of dead-letter queues (DLQ) for malformed poison-pill messages",
      "Circular event loops between choreographies"
    ],
    "referenceIds": [
      "sre-slo",
      "sre-monitoring"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=jc_qiMubWf0",
    "youtubeVideoId": "jc_qiMubWf0",
    "videoChannel": "Jose Diaz"
  },
  {
    "id": "database-engineering",
    "stage": "Architecture & Design",
    "title": "Database Architecture, Normalization & Migrations",
    "summary": "Master relational modeling, NoSQL trade-offs, indexing, transactions, and zero-downtime migrations.",
    "explanation": "Data architecture dictates long-term system scalability. Relational databases (PostgreSQL, MySQL) enforce 1NF-3NF normalization and ACID transactions. NoSQL stores (Document, Key-Value, Columnar) sacrifice joins for horizontal partitionability. Master B-Tree and GIN indexing, execution plans (EXPLAIN ANALYZE), and connection pooling. For schema updates in 24/7 systems, execute zero-downtime Expand and Contract migrations: add nullable column -> deploy dual-write code -> backfill data -> drop old column.",
    "takeaways": [
      "Index selectively based on query patterns; avoid over-indexing that degrades write throughput",
      "Never perform blocking schema alterations (e.g. adding column with default on huge tables) without zero-downtime techniques",
      "Use connection poolers (PgBouncer) to prevent database exhaustion under concurrency spikes"
    ],
    "practice": "Write an expand/contract migration script plan to rename a critical production user table column on a 50-million row database with zero downtime.",
    "realWorldExample": "GitHub's zero-downtime MySQL migrations using gh-ost to copy and sync tables online.",
    "commonPitfalls": [
      "N+1 query cascades in ORM frameworks",
      "Missing composite indexes on multi-column query filters",
      "Running long-lived transactions holding table-level locks"
    ],
    "referenceIds": [
      "dora",
      "nist-ssdf"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=zk_zggxQsxQ",
    "youtubeVideoId": "zk_zggxQsxQ",
    "videoChannel": "Mohit Chhabra"
  },
  {
    "id": "solid-principles",
    "stage": "Patterns & Clean Code",
    "title": "SOLID Principles & Object-Oriented Design",
    "summary": "Apply Single Responsibility, Open/Closed, Liskov, Interface Segregation, and Dependency Inversion.",
    "explanation": "The SOLID principles guide maintainable object-oriented and modular system design. Single Responsibility (SRP): a module should have only one reason to change. Open/Closed (OCP): open for extension, closed for modification via polymorphism. Liskov Substitution (LSP): subtypes must be substitutable for their base types without altering correctness. Interface Segregation (ISP): clients should not depend on interfaces they do not use. Dependency Inversion (DIP): depend on abstractions (interfaces), not concrete implementations.",
    "takeaways": [
      "DIP enables testability by allowing mock and stub injection into business logic",
      "Favor composition over inheritance to avoid brittle, deep class hierarchies",
      "Keep interfaces small, focused, and tailored to consumer needs (ISP)"
    ],
    "practice": "Refactor a monolithic God-class NotificationSender violating all 5 SOLID principles into decoupled strategies with dependency injection.",
    "realWorldExample": "Spring Framework and NestJS dependency injection engines structuring enterprise architectures.",
    "commonPitfalls": [
      "Creating single-method interfaces for every trivial function",
      "Subclassing just to reuse code rather than modeling a true \"is-a\" relationship",
      "Ignoring DIP and hardcoding new dependencies inside constructors"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Uncle+Bob+SOLID+Principles+Object+Oriented+Design",
    "youtubeVideoId": "zHiWqnTWsn4",
    "videoChannel": "Robert C. Martin (Uncle Bob)"
  },
  {
    "id": "design-patterns-gof",
    "stage": "Patterns & Clean Code",
    "title": "Design Patterns (Creational, Structural, Behavioral)",
    "summary": "Leverage battle-tested Gang of Four patterns to solve recurring architectural problems.",
    "explanation": "Design patterns provide shared architectural vocabulary for proven design solutions. Creational patterns (Factory Method, Abstract Factory, Builder, Singleton) control object instantiation. Structural patterns (Adapter, Decorator, Facade, Proxy) organize relationships between entities and decouple legacy systems. Behavioral patterns (Strategy, Observer, Command, State, Chain of Responsibility) manage runtime execution and dynamic algorithm swapping.",
    "takeaways": [
      "Use Strategy to swap algorithms (e.g. payment gateways, tax calculation) without if/else branching",
      "Use Adapter to bridge third-party vendor APIs into your domain interfaces",
      "Use Observer / PubSub for decoupled notifications across application boundaries"
    ],
    "practice": "Implement the Strategy pattern for multi-carrier shipping rate calculation (FedEx, UPS, DHL) and wrap a legacy courier with an Adapter.",
    "realWorldExample": "Java's InputStream hierarchy (Decorator) and React's event handling (Observer/SyntheticEvent).",
    "commonPitfalls": [
      "Over-engineering simple tasks with unnecessary abstract factories",
      "Abusing Singleton as a glorified global mutable variable",
      "Forgetting thread safety in concurrent singleton implementations"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Christopher+Okhravi+Gang+of+Four+Design+Patterns+Full+Course",
    "youtubeVideoId": "v9ejT8FO-7I",
    "videoChannel": "Christopher Okhravi"
  },
  {
    "id": "clean-code-refactoring",
    "stage": "Patterns & Clean Code",
    "title": "Clean Code, Code Smells & Refactoring",
    "summary": "Identify code smells, manage technical debt, and refactor safely with test harnesses.",
    "explanation": "Clean code is code that is easy to read, reason about, and modify. Recognize code smells: Long Method, Large Class, Primitive Obsession, Feature Envy, and Shotgun Surgery. Apply Martin Fowler's refactoring catalog: Extract Function, Replace Temp with Query, Introduce Parameter Object, and Decompose Conditional. Use Boy Scout rule (leave code cleaner than you found it) and quantify technical debt to prioritize refactoring within engineering sprints.",
    "takeaways": [
      "Refactor under the protection of comprehensive automated tests to avoid regressions",
      "Eliminate Primitive Obsession by encapsulating domain concepts into strongly typed Value Objects",
      "Keep functions small with low cyclomatic complexity (< 10 branching paths)"
    ],
    "practice": "Take a 200-line checkout function with nested conditionals, calculate cyclomatic complexity, and refactor it into clean, tested domain methods.",
    "realWorldExample": "Martin Fowler's classic Refactoring book examples and Kent Beck's Tidy First principles.",
    "commonPitfalls": [
      "Refactoring without an existing automated test suite",
      "Doing massive rewrite refactorings on long-lived branches instead of small PRs",
      "Obsessing over code brevity at the expense of readability"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=GOTO+Conferences+Clean+Code+Refactoring+Code+Smells",
    "youtubeVideoId": "FHWwtpsKGMM",
    "videoChannel": "GOTO Conferences / Clean Code"
  },
  {
    "id": "project-structure",
    "stage": "Patterns & Clean Code",
    "title": "Project Structure & Clean Architecture",
    "summary": "Organize files and dependencies using Clean Architecture, Hexagonal, and Domain-Driven Design.",
    "explanation": "A codebase directory structure is an architectural blueprint. In Clean Architecture / Hexagonal Architecture (Ports and Adapters), the inner core represents Enterprise Business Rules (Domain Entities), wrapped by Application Use Cases, followed by Interface Adapters (Controllers, Presenters), and outer Frameworks (DB, Web server). The Dependency Rule dictates that dependencies point strictly inward toward high-level business policies, never outward toward databases or web frameworks.",
    "takeaways": [
      "Inner domain layers have zero dependencies on frameworks, databases, or UI libraries",
      "Outer layers communicate with inner layers through dependency-injected interfaces (Ports)",
      "Organize code by cohesive domain features rather than purely technical layers for large systems"
    ],
    "practice": "Design a Clean Architecture folder structure for a banking service ensuring domain calculation logic can be unit-tested without loading a database.",
    "realWorldExample": "Standard Go project layout (golang-standards/project-layout) and Uncle Bob's Clean Architecture reference implementations.",
    "commonPitfalls": [
      "Allowing database models (ORM entities) to leak into domain business logic",
      "Circular dependency imports between modules",
      "Creating empty abstraction folders that add indirection without architectural purpose"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Devoxx+Clean+Architecture+Hexagonal+Architecture+DDD",
    "youtubeVideoId": "co3acmgP2Ng",
    "videoChannel": "Devoxx"
  },
  {
    "id": "secure-by-design",
    "stage": "Security & DevSecOps",
    "title": "Secure by Design & Secure SDLC (NIST SSDF)",
    "summary": "Embed security across requirements, design, coding, CI/CD, and vulnerability handling.",
    "explanation": "Security is not a final scan before launch; it is a fundamental quality attribute. NIST SP 800-218 (Secure Software Development Framework / SSDF) defines core practice areas: Prepare the Organization (PO), Protect the Software (PS), Produce Well-Secured Software (PW), and Respond to Vulnerabilities (RV). CISA's Secure by Design emphasizes radical transparency, memory-safe languages, multi-factor authentication (MFA) by default, and eliminating entire vulnerability classes at the architecture phase.",
    "takeaways": [
      "Shift-left security: identify and mitigate risks during requirements and architectural design",
      "Adopt memory-safe languages and safe-by-default framework libraries",
      "Maintain an active vulnerability disclosure program (VDP) and rapid security patch response process"
    ],
    "practice": "Create a Secure Software Development checklist for your team mapping each pull request to NIST SSDF PW and PS practice controls.",
    "realWorldExample": "CISA Secure by Design pledge signed by over 200 software manufacturers committing to default MFA and eliminated flaw classes.",
    "commonPitfalls": [
      "Treating security as a blocking gate at release instead of continuous practice",
      "Relying solely on automated scanners to catch architectural vulnerabilities",
      "Hardcoding secrets or bypasses in test configurations"
    ],
    "referenceIds": [
      "nist-ssdf",
      "cisa-sbd"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=NIST+Secure+Software+Development+Framework+SSDF",
    "youtubeVideoId": "sPgHY7BcQCk",
    "videoChannel": "NIST / NextLabs"
  },
  {
    "id": "threat-modeling-stride",
    "stage": "Security & DevSecOps",
    "title": "Threat Modeling & STRIDE Framework",
    "summary": "Identify, rank, and mitigate architectural security flaws before writing code.",
    "explanation": "Threat modeling analyzes systems from an attacker's perspective to find structural vulnerabilities. Use the 4 foundational questions: What are we building? What can go wrong? What are we doing about it? Did we do a good job? Use the STRIDE model: Spoofing (identity), Tampering (data alteration), Repudiation (denying actions), Information Disclosure (data breach), Denial of Service (availability outage), and Elevation of Privilege (unauthorized permissions). Map trust boundaries and apply specific controls.",
    "takeaways": [
      "Draw data flow diagrams (DFDs) highlighting every boundary where trust levels change",
      "Map each identified threat to an actionable mitigation and automated verification test",
      "Update the threat model continuously as services and APIs evolve"
    ],
    "practice": "Perform a STRIDE threat analysis on a user file-upload service (S3 pre-signed URLs, metadata storage, virus scanner, public download).",
    "realWorldExample": "Microsoft's Security Development Lifecycle threat modeling methodology used across Azure and Windows.",
    "commonPitfalls": [
      "Threat modeling once and archiving the diagram in a wiki",
      "Focusing only on code implementation bugs while ignoring architectural trust boundaries",
      "Treating internal microservice networks as implicitly trusted"
    ],
    "referenceIds": [
      "threat-modeling",
      "owasp-asvs"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=k7IQK-7Pvt4",
    "youtubeVideoId": "k7IQK-7Pvt4",
    "videoChannel": "KnowMore By MSF"
  },
  {
    "id": "authn-authz-identity",
    "stage": "Security & DevSecOps",
    "title": "Authentication, Authorization & OAuth 2.0 / OIDC",
    "summary": "Implement secure identity, token validation, OAuth 2.0 with PKCE, RBAC, and ABAC.",
    "explanation": "Authentication (AuthN) verifies who a principal is; Authorization (AuthZ) verifies what they are allowed to do. Use OpenID Connect (OIDC) on top of OAuth 2.0 for federated identity. In public and mobile clients, always enforce the Proof Key for Code Exchange (PKCE) flow to prevent authorization code interception. Sign and verify JWTs using asymmetric cryptography (RS256/ES256) and validate issuer, audience, and expiration. Implement Role-Based Access Control (RBAC) or Attribute-Based Access Control (ABAC).",
    "takeaways": [
      "Never rely on client-side role checks; enforce authorization server-side on every request",
      "Always use OAuth 2.0 Authorization Code Flow with PKCE for single-page apps and mobile apps",
      "Keep JWT lifetimes short (e.g. 15 minutes) and store refresh tokens in secure HttpOnly cookies"
    ],
    "practice": "Write an authorization middleware in Node/Go that verifies an RS256 JWT, extracts tenant and role claims, and enforces granular object-level ownership.",
    "realWorldExample": "Auth0 / Okta standard enterprise identity architecture implementing OIDC with PKCE.",
    "commonPitfalls": [
      "Using \"alg: none\" in JWT verification",
      "Broken Object Level Authorization (BOLA/IDOR) where users access /api/orders/:id belonging to others",
      "Storing sensitive tokens in browser localStorage vulnerable to XSS"
    ],
    "referenceIds": [
      "owasp-asvs",
      "nist-ssdf"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Okta+Developer+OAuth+2.0+OpenID+Connect+PKCE+Scopes",
    "youtubeVideoId": "t18YB3xDfXI",
    "videoChannel": "OktaDev"
  },
  {
    "id": "owasp-top-10",
    "stage": "Security & DevSecOps",
    "title": "OWASP Top 10 Vulnerabilities & ASVS Verification",
    "summary": "Prevent Injection, Broken Access Control, SSRF, XSS, and CSRF using OWASP standards.",
    "explanation": "The OWASP Top 10 documents the most critical web application security risks: A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection (SQL, Command, LDAP), A04 Insecure Design, A05 Security Misconfiguration, A06 Vulnerable Components, A07 Identification & Auth Failures, A08 Software & Data Integrity Failures, A09 Security Logging & Monitoring Failures, and A10 Server-Side Request Forgery (SSRF). Use the OWASP Application Security Verification Standard (ASVS 5.0) to establish testable verification requirements.",
    "takeaways": [
      "Use parameterized queries / prepared statements for 100% protection against SQL Injection",
      "Prevent SSRF by restricting outbound HTTP requests from web servers to an explicit allowlist",
      "Encode all dynamic content on output and deploy strict Content Security Policy (CSP) headers"
    ],
    "practice": "Review a vulnerable code snippet containing SQLi, IDOR, and SSRF flaws, fix them with safe patterns, and write negative automated test cases.",
    "realWorldExample": "Capital One SSRF cloud breach via metadata service and modern AWS IMDSv2 token defenses.",
    "commonPitfalls": [
      "Concatenating strings into SQL queries",
      "Allowing user-supplied URLs to be fetched by backend servers without private IP filtering",
      "Relying on client-side input validation alone"
    ],
    "referenceIds": [
      "owasp-asvs"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=OWASP+Top+10+ASVS+Complete+Course+Injection+SSRF+Access+Control",
    "youtubeVideoId": "wUaeKEl1RCw",
    "videoChannel": "Telusko / OWASP"
  },
  {
    "id": "data-protection-crypto",
    "stage": "Security & DevSecOps",
    "title": "Cryptography, Secrets Management & Data Privacy",
    "summary": "Secure data in transit and at rest, manage secrets with Vault, and comply with GDPR/CCPA.",
    "explanation": "Protect data across its entire lifecycle: in transit (TLS 1.3 with forward secrecy), in use (isolated memory, least privilege), and at rest (AES-256 with envelope encryption via KMS). Hash passwords with slow, salted, memory-hard algorithms (Argon2id, bcrypt), never fast hashes like MD5/SHA-256. Manage application secrets using dedicated secret vaults (HashiCorp Vault, AWS Secrets Manager) with automatic rotation; never commit secrets into Git or inject them into client bundles.",
    "takeaways": [
      "Always use Argon2id or bcrypt with appropriate work factors for credential hashing",
      "Use envelope encryption (KMS customer master key + data encryption keys) for database column encryption",
      "Implement data retention policies, right to be forgotten (GDPR), and zero-logging of PII in logs"
    ],
    "practice": "Set up an automated secret detection pre-commit hook and design an envelope encryption wrapper for encrypting sensitive customer SSNs in Postgres.",
    "realWorldExample": "Signal protocol end-to-end encryption architecture and AWS KMS envelope encryption model.",
    "commonPitfalls": [
      "Rolling your own crypto algorithms",
      "Using ECB mode instead of authenticated GCM mode in AES encryption",
      "Committing .env files or API keys into public or private Git repositories"
    ],
    "referenceIds": [
      "nist-ssdf",
      "owasp-asvs"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Computerphile+Cryptography+Encryption+Key+Management+Data+Privacy",
    "youtubeVideoId": "GSIDS_lvRv4",
    "videoChannel": "Computerphile"
  },
  {
    "id": "supply-chain-security",
    "stage": "Security & DevSecOps",
    "title": "Software Supply Chain Security & SBOM",
    "summary": "Guard against malicious dependencies, generate SBOMs, and enforce SLSA build provenance.",
    "explanation": "Modern applications are 80-90% third-party and open-source code. Software supply chain attacks compromise development tools, package registries, and build systems (e.g. SolarWinds, log4j, npm typosquatting). Mitigate risks by pinning exact dependency versions with lockfiles, running Software Composition Analysis (SCA) scanners in CI, generating Software Bill of Materials (SBOM in CycloneDX or SPDX format), and verifying build provenance using SLSA (Supply-chain Levels for Software Artifacts).",
    "takeaways": [
      "Generate and store machine-readable SBOMs for every production release artifact",
      "Pin dependencies and verify cryptographic checksums in package manager lockfiles",
      "Restrict build runner credentials and isolate CI environments from internet access during builds"
    ],
    "practice": "Integrate an automated SBOM generation step (CycloneDX) and SCA vulnerability gate into a GitHub Actions build pipeline.",
    "realWorldExample": "The SolarWinds Orion build system compromise and the executive order mandating federal SBOM adoption.",
    "commonPitfalls": [
      "Blindly running npm install with floating caret (^) dependencies in production builds",
      "Ignoring transitive vulnerability alerts until a critical CVE breaks",
      "Granting write permissions to external PRs in CI automation workflows"
    ],
    "referenceIds": [
      "nist-ssdf",
      "cisa-sbd"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux+Foundation+SBOM+Software+Supply+Chain+Security",
    "youtubeVideoId": "NAvms1JbnRY",
    "videoChannel": "The Linux Foundation"
  },
  {
    "id": "testing-pyramid",
    "stage": "Testing & QA",
    "title": "Testing Strategy & The Testing Pyramid",
    "summary": "Balance unit, integration, and end-to-end tests; master test doubles (mocks, stubs, fakes).",
    "explanation": "The Testing Pyramid balances test execution speed, maintenance cost, and confidence. Unit tests form the broad base: they are fast, isolated, and test pure business logic in milliseconds. Integration tests verify interactions between components, databases, and third-party gateways using containers (Testcontainers). End-to-End (E2E) tests simulate realistic user journeys through the browser/API. Use test doubles correctly: Dummies, Stubs (fixed responses), Spies (recorded calls), Mocks (expected interactions), and Fakes (in-memory working implementations).",
    "takeaways": [
      "Invest heavily in fast, deterministic unit tests and contract integration tests",
      "Prefer in-memory Fakes (e.g. FakePaymentGateway) over brittle, over-mocked method stubs",
      "Keep the E2E test suite small and focused strictly on mission-critical revenue user paths"
    ],
    "practice": "Implement an in-memory FakeUserRepository and write unit, integration, and boundary tests for user registration with duplicate email validation.",
    "realWorldExample": "Google's testing culture with 70% unit, 20% integration, and 10% E2E test distribution.",
    "commonPitfalls": [
      "Testing implementation details instead of observable behavior (mock-heavy brittle tests)",
      "Ice cream cone anti-pattern (too many slow E2E tests, too few unit tests)",
      "Flaky tests that fail intermittently and destroy team trust in CI"
    ],
    "referenceIds": [
      "dora",
      "owasp-asvs"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Google+Testing+Blog+Test+Pyramid+Unit+Integration+E2E",
    "youtubeVideoId": "jKQs1s4ygxI",
    "videoChannel": "Google Testing / BazAI"
  },
  {
    "id": "tdd-bdd",
    "stage": "Testing & QA",
    "title": "Test-Driven Development (TDD) & BDD In Practice",
    "summary": "Master the Red-Green-Refactor rhythm, property-based testing, and living documentation.",
    "explanation": "Test-Driven Development (TDD) is an architectural design technique disguised as a testing practice. Follow the strict cycle: 1. Red (write a failing test defining desired behavior), 2. Green (write the simplest code that makes the test pass), 3. Refactor (improve design, eliminate duplication, clean up code while keeping tests green). Behavior-Driven Development (BDD) extends TDD by framing tests in user-readable Given-When-Then specifications, turning test suites into living documentation that product managers and engineers share.",
    "takeaways": [
      "Write the test before writing implementation code to guarantee testable, modular interfaces",
      "Take small steps: write just enough code to pass the current failing assertion",
      "Refactor only when in the Green state, keeping tests running continuously"
    ],
    "practice": "Build a Roman Numeral converter or Bowling Game score calculator using pure TDD in 3-minute Red-Green-Refactor intervals.",
    "realWorldExample": "Kent Beck's original Money example and modern BDD workflows with Cucumber and Playwright.",
    "commonPitfalls": [
      "Writing tests after the code is finished and calling it TDD",
      "Refactoring while in the Red state (fixing bugs and restructuring at the same time)",
      "Testing trivial getters and setters instead of domain rules"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Dave+Farley+Test+Driven+Development+BDD+Red+Green+Refactor",
    "youtubeVideoId": "llaUBH5oayw",
    "videoChannel": "Dave Farley - Continuous Delivery"
  },
  {
    "id": "performance-caching",
    "stage": "Testing & QA",
    "title": "Performance Engineering, Caching & Scalability",
    "summary": "Master cache topologies, cache invalidation, tail latency (p99), and profiling bottlenecks.",
    "explanation": "Performance engineering ensures systems remain fast and responsive under load. Profile before optimizing: use flamegraphs and CPU/memory profilers to find actual bottlenecks rather than guessing. Understand latency percentiles (p50, p95, p99, p99.9); tail latency determines user dissatisfaction at scale. Implement caching strategies: Cache-Aside (lazy loading), Write-Through, Write-Behind, and Refresh-Ahead. Design cache eviction (LRU) and TTLs deliberately, and protect against the Thundering Herd (Cache Stampede) problem.",
    "takeaways": [
      "Always optimize for tail latency (p95/p99) rather than average response times",
      "Use probabilistic early expiration or mutex locks to prevent cache stampedes under high concurrency",
      "Measure before and after every optimization; premature optimization is the root of evil"
    ],
    "practice": "Design a distributed Cache-Aside wrapper in Redis with single-flight mutex locking to prevent database stampedes during cache misses.",
    "realWorldExample": "Discord scaling their messaging database from MongoDB to Cassandra to ScyllaDB to eliminate p99 tail latency spikes.",
    "commonPitfalls": [
      "Assuming average latency represents user experience",
      "Not setting TTLs on cache entries, leading to memory leaks and stale data",
      "Premature optimization of code micro-benchmarks while ignoring slow database queries"
    ],
    "referenceIds": [
      "sre-monitoring",
      "otel"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Hussein+Nasser+Performance+Engineering+Caching+Scalability+Cache+Invalidation",
    "youtubeVideoId": "ccemOqDrc2I",
    "videoChannel": "Hussein Nasser"
  },
  {
    "id": "load-stress-testing",
    "stage": "Testing & QA",
    "title": "Load, Stress & Chaos Engineering",
    "summary": "Validate capacity limits with k6, benchmark saturation points, and inject faults via Chaos Engineering.",
    "explanation": "Systems behave differently under extreme pressure. Load testing verifies performance under expected production volume. Stress testing pushes the system beyond maximum capacity to find its breaking point and verify graceful degradation (e.g. returning 429 Too Many Requests or degraded responses instead of crashing). Soak testing runs load over hours to detect memory leaks and connection exhaustion. Chaos Engineering deliberately injects latency, killed pods, and partitioned networks into staging/production to verify resilience.",
    "takeaways": [
      "Define clear pass/fail thresholds in load test scripts (e.g. p95 < 200ms, error rate < 0.1%)",
      "Verify that systems fail gracefully under saturation through shedding and rate limiting",
      "Practice Chaos Game Days to validate alert triggers and automated failover before real outages occur"
    ],
    "practice": "Write a k6 load test script simulating 500 concurrent users shopping online with ramp-up, steady-state, and spike phases.",
    "realWorldExample": "Netflix Chaos Monkey and Chaos Kong randomly terminating AWS instances and entire availability zones.",
    "commonPitfalls": [
      "Running load tests against production databases without isolated test data",
      "Ignoring connection pool exhaustion in stress test reports",
      "Testing only happy-path HTTP 200 responses under load"
    ],
    "referenceIds": [
      "sre-slo",
      "sre-monitoring"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Grafana+Labs+k6+Load+Testing+Stress+Chaos+Engineering",
    "youtubeVideoId": "ghuo8m7AXEM",
    "videoChannel": "Grafana Labs / k6"
  },
  {
    "id": "git-branching-semver",
    "stage": "DevOps, SRE & Operations",
    "title": "Version Control, Trunk-Based Git & SemVer",
    "summary": "Streamline team collaboration with Trunk-Based Development, Conventional Commits, and SemVer 2.0.",
    "explanation": "High-performing teams avoid long-lived feature branches that lead to \"merge hell\". Adopt Trunk-Based Development: engineers merge small, frequent commits into the main trunk daily, using Feature Flags to hide uncompleted work in production. Standardize commit messages with Conventional Commits (feat:, fix:, chore:, refactor:) to enable automated changelog generation and automated Semantic Versioning (SemVer 2.0: MAJOR.MINOR.PATCH). Protect main with branch rules requiring passing CI and peer approvals.",
    "takeaways": [
      "Trunk-based development correlates directly with high delivery performance and low change failure rates",
      "Use Feature Toggles / Flags to decouple code deployment from feature release to users",
      "Follow Semantic Versioning strictly: bump MAJOR for breaking API changes, MINOR for features, PATCH for fixes"
    ],
    "practice": "Configure a Git repository with branch protection rules, signed commits, conventional commit linting, and automated SemVer release tags.",
    "realWorldExample": "Google and Facebook mono-repository trunk-based development with thousands of daily commits to main.",
    "commonPitfalls": [
      "Long-lived feature branches lasting weeks, resulting in painful merge conflicts",
      "Treating Git commits as backup checkpoints rather than reviewable atomic changes",
      "Making breaking API changes in MINOR or PATCH version bumps"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Google+Engineering+Trunk+Based+Development+Git+Semantic+Versioning",
    "youtubeVideoId": "nsBXIQNioM4",
    "videoChannel": "Google Engineering / Uplatz"
  },
  {
    "id": "ci-cd-pipelines",
    "stage": "DevOps, SRE & Operations",
    "title": "CI/CD Pipelines, Quality Gates & IaC",
    "summary": "Automate linting, testing, security scans, artifact promotion, and Infrastructure as Code.",
    "explanation": "Continuous Integration (CI) automatically builds and validates every code commit. Quality gates enforce linting, type checks, unit and integration tests, and security scans (SAST, SCA). Continuous Delivery (CD) ensures the software is always in a releasable state, promoting immutable build artifacts through dev, staging, and prod. Manage cloud infrastructure declaratively using Infrastructure as Code (Terraform, Pulumi, OpenTofu) stored in Git (GitOps), ensuring environments are reproducible and auditable.",
    "takeaways": [
      "Build once, promote everywhere: deploy the identical immutable Docker artifact across environments",
      "CI builds must be fast (< 10 minutes) to prevent developer context switching and pipeline queues",
      "Define all cloud infrastructure in code (IaC) with peer review and state locking"
    ],
    "practice": "Write a GitHub Actions CI/CD pipeline workflow with lint, test, docker build, Trivy vulnerability scan, and staging deployment steps.",
    "realWorldExample": "GitLab and GitHub automated workflow pipelines executing millions of containerized builds daily.",
    "commonPitfalls": [
      "Rebuilding artifacts with different code or dependencies for each environment",
      "Slow, flaky CI pipelines that developers bypass or ignore",
      "Making manual changes in cloud provider web consoles without reflecting them in IaC"
    ],
    "referenceIds": [
      "dora",
      "nist-ssdf"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=TechWorld+with+Nana+CI+CD+Terraform+DevOps+Complete+Course",
    "youtubeVideoId": "R8_veQiYBjI",
    "videoChannel": "TechWorld with Nana"
  },
  {
    "id": "containers-kubernetes",
    "stage": "DevOps, SRE & Operations",
    "title": "Containers, Docker & Kubernetes Orchestration",
    "summary": "Package microservices into OCI containers and orchestrate deployments with Kubernetes.",
    "explanation": "Containerization packages application code, runtime, system tools, and libraries into a portable, lightweight OCI image. Write multi-stage Dockerfiles to minimize image size and strip build dependencies and compilers from the final production container. Kubernetes orchestrates containers at scale: manage Pods, ReplicaSets, Deployments, Services (ClusterIP, LoadBalancer), and Ingress. Configure liveness and readiness probes, resource requests and limits (CPU/Memory), and Horizontal Pod Autoscalers (HPA).",
    "takeaways": [
      "Use multi-stage Docker builds and non-root users for minimal, secure production container images",
      "Configure accurate liveness and readiness probes to prevent traffic routing to booting or crashed pods",
      "Always specify CPU and memory requests and limits to prevent noisy-neighbor pod evictions (OOMKilled)"
    ],
    "practice": "Write an optimized multi-stage Dockerfile for a Node/Go web service running as an unprivileged user, and create a Kubernetes Deployment with HPA.",
    "realWorldExample": "Google processing billions of containers weekly using Borg (the predecessor to Kubernetes).",
    "commonPitfalls": [
      "Running containers as root user in production",
      "Missing readiness probes causing dropped traffic during rolling updates",
      "Not setting memory limits, allowing a memory leak to crash the entire node"
    ],
    "referenceIds": [
      "dora",
      "cisa-sbd"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=kTp5xUtcalw",
    "youtubeVideoId": "kTp5xUtcalw",
    "videoChannel": "freeCodeCamp.org"
  },
  {
    "id": "deployment-strategies",
    "stage": "DevOps, SRE & Operations",
    "title": "Zero-Downtime Deployment Strategies & Canary Rollouts",
    "summary": "Deploy safely using Blue/Green, Canary releases, Rolling updates, and Feature Flags.",
    "explanation": "Zero-downtime deployment ensures users experience uninterrupted service while new versions are released. In Rolling Deployments, pods are incrementally replaced one by one. In Blue/Green Deployments, two identical environments exist; the router switches 100% of traffic instantly from Blue to Green after verification. In Canary Releases, a small percentage of live traffic (e.g. 5-10%) routes to the new version while automated metrics monitor error rates; if healthy, traffic scales to 100%, otherwise traffic instantly rolls back with zero user impact.",
    "takeaways": [
      "Canary deployments minimize blast radius by exposing only a tiny slice of real traffic to potential bugs",
      "Automate instant rollback based on error rate or latency SLO threshold breaches",
      "Always ensure backward compatibility in database schemas and APIs before switching traffic"
    ],
    "practice": "Design an automated Canary release pipeline configuration with Prometheus metric validation and automatic rollback if error rate exceeds 1%.",
    "realWorldExample": "Meta and Netflix canary systems evaluating telemetry from 1% of users before global deployment.",
    "commonPitfalls": [
      "Canarying without automated health analysis (manual human watching dashboards)",
      "Incompatible database migrations deployed simultaneously with code",
      "Long session stickiness breaking canary traffic distribution"
    ],
    "referenceIds": [
      "dora",
      "sre-slo"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=AWS+Blue+Green+Canary+Deployment+Zero+Downtime+Feature+Flags",
    "youtubeVideoId": "jzHGIbq045Q",
    "videoChannel": "Anton Putra / AWS"
  },
  {
    "id": "sre-sli-slo-resilience",
    "stage": "DevOps, SRE & Operations",
    "title": "Site Reliability Engineering (SRE), SLOs & Resilience",
    "summary": "Define SLIs, SLOs, and Error Budgets; implement Circuit Breakers and Bulkheads.",
    "explanation": "Site Reliability Engineering (SRE) applies software engineering to infrastructure and operations. Define Service Level Indicators (SLIs) to measure service health (e.g. percentage of successful requests under 250ms). Set Service Level Objectives (SLOs) as the agreed internal reliability target (e.g. 99.9% over 30 days). The difference is the Error Budget (0.1% downtime); when exhausted, feature releases halt to prioritize reliability engineering. Implement resilience patterns: Circuit Breakers, Bulkheads, Timeouts, and Exponential Backoff with Jitter.",
    "takeaways": [
      "An SLO should be based on user happiness, not arbitrary internal vanity metrics",
      "Error budgets balance feature innovation velocity with operational stability",
      "Always add jitter (randomness) to exponential backoff retries to prevent retry stampedes"
    ],
    "practice": "Calculate the 30-day error budget for a 99.95% SLO service and write a Circuit Breaker implementation with closed, open, and half-open states.",
    "realWorldExample": "Google SRE book practices and Netflix Hystrix/Resilience4j resilience libraries.",
    "commonPitfalls": [
      "Setting 100% availability SLOs which are economically impossible and unnecessary",
      "Paging on-call engineers for non-actionable warnings that do not impact user SLOs",
      "Retrying indefinitely without backoff, causing self-inflicted Denial of Service (retry storms)"
    ],
    "referenceIds": [
      "sre-slo",
      "sre-monitoring"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=Google+Cloud+Tech+SRE+SLI+SLO+SLA+Error+Budgets",
    "youtubeVideoId": "Akri1BlGp10",
    "videoChannel": "Tech Tutorials with Piyush / Google SRE"
  },
  {
    "id": "observability-opentelemetry",
    "stage": "DevOps, SRE & Operations",
    "title": "Observability Pillars (Traces, Metrics, Logs)",
    "summary": "Correlate Distributed Tracing, Metrics, and Structured Logs using OpenTelemetry.",
    "explanation": "Observability is the ability to understand a system's internal state solely from its external outputs. The three pillars are Traces, Metrics, and Logs, unified under the OpenTelemetry (OTel) standard. Distributed Tracing assigns a unique Trace ID and Span IDs across microservices to trace the exact path and latency breakdown of every request. Metrics (Counters, Gauges, Histograms) track aggregations like Google's 4 Golden Signals (Latency, Traffic, Errors, Saturation). Logs must be structured JSON with trace correlation IDs.",
    "takeaways": [
      "Correlate logs, traces, and metrics using a shared W3C Trace Context Trace-ID header",
      "Monitor the 4 Golden Signals (Latency, Traffic, Errors, Saturation) for high-level health",
      "Sanitize all telemetry to strictly exclude passwords, tokens, API keys, and personal data (PII)"
    ],
    "practice": "Instrument a microservice with OpenTelemetry SDK to emit distributed trace spans, custom metric counters, and correlated structured JSON logs.",
    "realWorldExample": "OpenTelemetry adoption across AWS, Google Cloud, Microsoft Azure, Datadog, and Grafana.",
    "commonPitfalls": [
      "High-cardinality metric labels (e.g. user IDs in Prometheus metrics) crashing the metrics database",
      "Unstructured console.log strings that cannot be parsed by log aggregators",
      "Logging sensitive customer tokens or payment card numbers into plain text logs"
    ],
    "referenceIds": [
      "otel",
      "sre-monitoring"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=CNCF+OpenTelemetry+Distributed+Tracing+Metrics+Logs",
    "youtubeVideoId": "1DTmuCTlGaE",
    "videoChannel": "CNCF [Cloud Native Computing Foundation]"
  },
  {
    "id": "incident-response-operations",
    "stage": "DevOps, SRE & Operations",
    "title": "Incident Management, Runbooks & Blameless Post-Mortems",
    "summary": "Structure incident commander roles, on-call rotations, runbooks, and blameless retrospectives.",
    "explanation": "When production breaks, organized response minimizes downtime. Define severity levels (SEV-1 Critical Outage to SEV-4 Minor Bug). During major incidents, designate an Incident Commander (coordinates), Operations Lead (executes fixes), and Communications Lead (updates stakeholders and users). Maintain up-to-date Runbooks for known failure modes. After resolution, conduct a Blameless Post-Mortem focused on systemic vulnerabilities, timelines, and root causes rather than individual human error.",
    "takeaways": [
      "Separate the Incident Commander role from the engineer actively debugging the issue",
      "Blameless culture encourages engineers to report mistakes openly without fear of punishment",
      "Every post-mortem must produce tracked, prioritized engineering tickets to prevent recurrence"
    ],
    "practice": "Conduct a simulated post-mortem on a 45-minute production database outage, mapping timeline, root cause, impact, and action items with owners.",
    "realWorldExample": "PagerDuty incident response documentation and Google's public cloud post-mortem reports.",
    "commonPitfalls": [
      "Blaming individuals for human error instead of fixing systemic safeguards",
      "Failing to track and complete post-mortem action items",
      "Out-of-date runbooks with broken commands during an active midnight incident"
    ],
    "referenceIds": [
      "sre-monitoring",
      "sre-slo"
    ],
    "youtubeUrl": "https://www.youtube.com/watch?v=NUmOZ3nnS7I",
    "youtubeVideoId": "NUmOZ3nnS7I",
    "videoChannel": "Tech Tutorials with Piyush"
  },
  {
    "id": "accessibility-inclusive",
    "stage": "DevOps, SRE & Operations",
    "title": "Web Accessibility (WCAG 2.2) & Inclusive Engineering",
    "summary": "Build interfaces compliant with WCAG 2.2 principles: Perceivable, Operable, Understandable, Robust.",
    "explanation": "Accessibility (a11y) is a core engineering requirement, not an optional visual enhancement. The W3C Web Content Accessibility Guidelines (WCAG 2.2) are organized under four POUR principles: Perceivable (content can be consumed by sight, hearing, or touch), Operable (all interactions can be operated via keyboard), Understandable (clear language, predictable UI), and Robust (compatible with screen readers and assistive technology). Support screen reader landmarks, visible focus rings, high contrast ratios (4.5:1), and reduced motion media queries.",
    "takeaways": [
      "Ensure every interactive element is fully reachable and operable via keyboard alone (Tab, Enter, Space)",
      "Use native semantic HTML elements (<button>, <nav>, <main>) instead of non-semantic <div onClick>",
      "Respect prefers-reduced-motion CSS media queries for users prone to motion sickness"
    ],
    "practice": "Audit an interactive web component for keyboard trap prevention, ARIA live regions, color contrast, and screen reader announcements.",
    "realWorldExample": "UK Government Digital Service (GDS) accessibility design system and Apple VoiceOver integration.",
    "commonPitfalls": [
      "Removing outline (:focus { outline: none }) without providing an alternative focus indicator",
      "Building custom dropdowns with <div> and <span> that lack keyboard navigation and ARIA states",
      "Relying exclusively on color to convey state (e.g. red error without an icon or text)"
    ],
    "referenceIds": [
      "wcag"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=W3C+WCAG+2.2+Web+Accessibility+Developer+Training",
    "youtubeVideoId": "20SHvU2PKsM",
    "videoChannel": "W3C Web Accessibility / Kevin Powell"
  },
  {
    "id": "engineering-culture-ethics",
    "stage": "DevOps, SRE & Operations",
    "title": "Engineering Culture, Code Reviews & Ethics",
    "summary": "Cultivate psychological safety, DORA metrics, effective code reviews, and software ethics.",
    "explanation": "High-performing software organizations excel because of their culture and systems of work. Google's Project Aristotle identified Psychological Safety as the single most critical factor in team success. Measure team delivery health with the 4 DORA metrics: Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Time to Restore Service. Practice respectful code reviews focusing on architecture, correctness, and security. Consider ethical implications of algorithms, user privacy, dark patterns, and open-source licenses.",
    "takeaways": [
      "Focus code reviews on design, safety, and correctness; let automated linters handle formatting",
      "Optimize the system of work to reduce lead time for changes and batch sizes",
      "Uphold software engineering ethics: protect user privacy, reject deceptive dark patterns, and respect software licenses"
    ],
    "practice": "Draft an engineering team code review guide and pull request etiquette agreement promoting constructive feedback and small PR sizes (< 400 lines).",
    "realWorldExample": "Google's Project Aristotle findings on team effectiveness and DORA State of DevOps annual industry reports.",
    "commonPitfalls": [
      "Gatekeeping and nitpicking formatting in code reviews instead of evaluating architecture",
      "Evaluating engineers by lines of code written or commits made",
      "Sacrificing user safety or privacy to achieve short-term business growth metrics"
    ],
    "referenceIds": [
      "dora"
    ],
    "youtubeUrl": "https://www.youtube.com/results?search_query=DORA+Metrics+Google+Engineering+Culture+Code+Reviews+Psychological+Safety",
    "youtubeVideoId": "S0KTo3VSwd0",
    "videoChannel": "Opsera / DORA"
  }
];

export const PROJECT_STRUCTURES: ProjectStructureModel[] = [
  {
    "id": "clean-architecture",
    "name": "Clean Architecture (Domain-Driven Design)",
    "tagline": "Inward dependency rule with isolated enterprise business rules",
    "description": "Separates pure domain business logic from databases, web frameworks, and third-party APIs. Enables independent unit testing without loading external dependencies.",
    "root": {
      "id": "clean-root",
      "label": "taskboard-clean/",
      "kind": "folder",
      "explanation": "Root directory for an enterprise clean-architecture application. Enforces the Dependency Inversion Rule: dependencies strictly point inward.",
      "children": [
        {
          "id": "clean-src",
          "label": "src/",
          "kind": "folder",
          "explanation": "Source code containing layers of the architecture organized from innermost (domain) to outermost (infrastructure).",
          "children": [
            {
              "id": "clean-domain",
              "label": "domain/",
              "kind": "folder",
              "explanation": "Innermost layer: Enterprise Business Rules. Contains core business logic, entities, value objects, domain events, and repository interfaces. Has ZERO external dependencies.",
              "architecturalRules": {
                "whatBelongs": "Pure domain entities, value objects, domain exceptions, and repository interfaces.",
                "whatDoesNot": "No imports of Express, Prisma, HTTP libraries, databases, or external frameworks."
              },
              "children": [
                {
                  "id": "clean-entity",
                  "label": "entities/Task.ts",
                  "kind": "file",
                  "explanation": "Core business entity containing business logic invariants, state transition rules, and validation.",
                  "codePreview": "export class Task {\n  private constructor(\n    public readonly id: TaskId,\n    private title: string,\n    private status: TaskStatus\n  ) {}\n\n  public static create(title: string): Task {\n    if (!title || title.trim().length < 3) {\n      throw new DomainValidationError(\"Task title must be at least 3 characters\");\n    }\n    return new Task(TaskId.generate(), title.trim(), TaskStatus.TODO);\n  }\n\n  public complete(): void {\n    if (this.status === TaskStatus.ARCHIVED) {\n      throw new DomainStateError(\"Archived tasks cannot be marked complete\");\n    }\n    this.status = TaskStatus.COMPLETED;\n  }\n}"
                },
                {
                  "id": "clean-repo-interface",
                  "label": "repositories/ITaskRepository.ts",
                  "kind": "file",
                  "explanation": "Interface defining data persistence contract required by the domain. Implemented by the infrastructure layer.",
                  "codePreview": "export interface ITaskRepository {\n  findById(id: TaskId): Promise<Task | null>;\n  save(task: Task): Promise<void>;\n  delete(id: TaskId): Promise<void>;\n}"
                }
              ]
            },
            {
              "id": "clean-app",
              "label": "application/",
              "kind": "folder",
              "explanation": "Application Business Rules layer: Orchestrates use cases and application workflows. Depends only on the Domain layer.",
              "architecturalRules": {
                "whatBelongs": "Use case interactors, application DTOs, input validation schemas, and workflow orchestrators.",
                "whatDoesNot": "Direct SQL queries, Express request/response handling, or low-level file I/O."
              },
              "children": [
                {
                  "id": "clean-usecase",
                  "label": "usecases/CreateTaskUseCase.ts",
                  "kind": "file",
                  "explanation": "Executes the create task workflow by coordinating domain entities and repository interfaces via dependency injection.",
                  "codePreview": "export class CreateTaskUseCase {\n  constructor(\n    private readonly taskRepo: ITaskRepository,\n    private readonly eventPublisher: IEventPublisher\n  ) {}\n\n  async execute(dto: CreateTaskInputDTO): Promise<TaskOutputDTO> {\n    const task = Task.create(dto.title);\n    await this.taskRepo.save(task);\n    await this.eventPublisher.publish(\"task.created\", { taskId: task.id.value });\n    return TaskMapper.toDTO(task);\n  }\n}"
                }
              ]
            },
            {
              "id": "clean-infra",
              "label": "infrastructure/",
              "kind": "folder",
              "explanation": "Outermost layer: Implements repository interfaces using actual databases (PostgreSQL, Prisma), handles network I/O and external services.",
              "architecturalRules": {
                "whatBelongs": "Database models, SQL queries, Redis cache clients, AWS S3 adapters, and email notification clients.",
                "whatDoesNot": "Core business calculation logic or domain entity definitions."
              },
              "children": [
                {
                  "id": "clean-repo-impl",
                  "label": "persistence/PostgresTaskRepository.ts",
                  "kind": "file",
                  "explanation": "Concrete implementation of ITaskRepository using Prisma or raw SQL client.",
                  "codePreview": "export class PostgresTaskRepository implements ITaskRepository {\n  constructor(private readonly prisma: PrismaClient) {}\n\n  async save(task: Task): Promise<void> {\n    await this.prisma.task.upsert({\n      where: { id: task.id.value },\n      update: { status: task.status },\n      create: { id: task.id.value, title: task.title, status: task.status }\n    });\n  }\n}"
                }
              ]
            },
            {
              "id": "clean-presentation",
              "label": "presentation/",
              "kind": "folder",
              "explanation": "Entry point: Web controllers, HTTP request parsers, route definitions, and authentication middlewares.",
              "children": [
                {
                  "id": "clean-controller",
                  "label": "controllers/TaskController.ts",
                  "kind": "file",
                  "explanation": "Translates HTTP JSON request into use case DTO, calls use case, and formats HTTP response.",
                  "codePreview": "export class TaskController {\n  constructor(private readonly createTaskUseCase: CreateTaskUseCase) {}\n\n  async handleCreate(req: Request, res: Response): Promise<void> {\n    try {\n      const result = await this.createTaskUseCase.execute({ title: req.body.title });\n      res.status(201).json({ success: true, data: result });\n    } catch (err: any) {\n      res.status(400).json({ error: err.message });\n    }\n  }\n}"
                }
              ]
            }
          ]
        },
        {
          "id": "clean-tests",
          "label": "tests/",
          "kind": "folder",
          "explanation": "Automated test suite divided into fast unit tests (domain), integration tests (infra), and end-to-end tests.",
          "children": [
            {
              "id": "clean-unit-test",
              "label": "unit/Task.test.ts",
              "kind": "file",
              "explanation": "Pure in-memory unit tests verifying domain entity state invariants in milliseconds."
            }
          ]
        },
        {
          "id": "clean-config",
          "label": "docker-compose.yml",
          "kind": "file",
          "explanation": "Declarative local development container setup with PostgreSQL database and Redis."
        },
        {
          "id": "clean-pkg",
          "label": "package.json",
          "kind": "file",
          "explanation": "Dependency manifest, build scripts, and linting configurations."
        }
      ]
    }
  },
  {
    "id": "microservice-api",
    "name": "Cloud-Native Microservice (Go / Spring / NestJS)",
    "tagline": "Standard packaging for high-throughput, containerized microservices",
    "description": "Separates public API definitions (gRPC/REST), internal business logic, database migrations, and Kubernetes deployment configurations.",
    "root": {
      "id": "ms-root",
      "label": "orders-microservice/",
      "kind": "folder",
      "explanation": "Production cloud-native microservice repository adhering to Standard Go / NestJS layout principles.",
      "children": [
        {
          "id": "ms-cmd",
          "label": "cmd/api/main.go",
          "kind": "file",
          "explanation": "Application entry point: reads environment variables, wires dependency injection, initializes database connection pools, and starts HTTP/gRPC servers.",
          "codePreview": "func main() {\n    cfg := config.Load()\n    db := database.Connect(cfg.DBUrl)\n    repo := repository.NewOrderRepo(db)\n    svc := service.NewOrderService(repo)\n    srv := handler.NewServer(svc)\n    \n    log.Fatal(srv.Start(\":8080\"))\n}"
        },
        {
          "id": "ms-internal",
          "label": "internal/",
          "kind": "folder",
          "explanation": "Private application code that cannot be imported by other repositories. Contains handlers, services, and repositories.",
          "children": [
            {
              "id": "ms-handler",
              "label": "handler/order_handler.go",
              "kind": "file",
              "explanation": "HTTP REST & gRPC endpoints handling serialization, validation, and status codes."
            },
            {
              "id": "ms-service",
              "label": "service/order_service.go",
              "kind": "file",
              "explanation": "Business logic for order processing, saga orchestration, inventory verification, and audit event emission."
            },
            {
              "id": "ms-repo",
              "label": "repository/order_repo.go",
              "kind": "file",
              "explanation": "Data access layer executing parameterized SQL queries, transactions, and connection management."
            },
            {
              "id": "ms-middleware",
              "label": "middleware/telemetry.go",
              "kind": "file",
              "explanation": "OpenTelemetry tracing, Prometheus metrics counter, and structured logging middleware."
            }
          ]
        },
        {
          "id": "ms-api",
          "label": "api/order.proto",
          "kind": "file",
          "explanation": "Protocol Buffers contract specification defining gRPC service methods and typed payload schemas.",
          "codePreview": "syntax = \"proto3\";\npackage order.v1;\n\nservice OrderService {\n  rpc CreateOrder (CreateOrderRequest) returns (CreateOrderResponse);\n  rpc GetOrderStatus (GetOrderStatusRequest) returns (OrderStatusResponse);\n}"
        },
        {
          "id": "ms-migrations",
          "label": "migrations/001_create_orders.sql",
          "kind": "file",
          "explanation": "Versioned database migration file executed during deployment quality gates."
        },
        {
          "id": "ms-docker",
          "label": "Dockerfile",
          "kind": "file",
          "explanation": "Multi-stage container build producing a minimal scratch/distroless production image running as non-root.",
          "codePreview": "FROM golang:1.24-alpine AS builder\nWORKDIR /app\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=linux go build -o /app/server cmd/api/main.go\n\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /app/server /server\nUSER nonroot:nonroot\nENTRYPOINT [\"/server\"]"
        },
        {
          "id": "ms-k8s",
          "label": "deployments/k8s-deployment.yaml",
          "kind": "file",
          "explanation": "Kubernetes declarative manifest with liveness probes, readiness probes, resource limits, and Horizontal Pod Autoscaler."
        }
      ]
    }
  },
  {
    "id": "fullstack-app",
    "name": "Modern Full-Stack Production Monorepo",
    "tagline": "Type-safe full-stack app with React/Vite/Next.js, Server Actions, and Prisma",
    "description": "Integrates frontend user interfaces, backend APIs, database ORM schemas, E2E test suites, and GitHub Actions CI/CD workflows into a single cohesive structure.",
    "root": {
      "id": "fs-root",
      "label": "saas-platform/",
      "kind": "folder",
      "explanation": "Modern full-stack web application with end-to-end type safety.",
      "children": [
        {
          "id": "fs-src",
          "label": "src/",
          "kind": "folder",
          "explanation": "Client and server source code.",
          "children": [
            {
              "id": "fs-app",
              "label": "app/",
              "kind": "folder",
              "explanation": "Application router directory containing page views, layouts, and server API route handlers.",
              "children": [
                {
                  "id": "fs-page",
                  "label": "dashboard/page.tsx",
                  "kind": "file",
                  "explanation": "Protected user dashboard view rendering metric cards and activity feeds."
                },
                {
                  "id": "fs-api",
                  "label": "api/checkout/route.ts",
                  "kind": "file",
                  "explanation": "Server-side API route verifying session authentication and creating checkout sessions."
                }
              ]
            },
            {
              "id": "fs-components",
              "label": "components/ui/Button.tsx",
              "kind": "file",
              "explanation": "Accessible, reusable design system UI primitives with keyboard navigation and focus management."
            },
            {
              "id": "fs-lib",
              "label": "lib/auth.ts",
              "kind": "file",
              "explanation": "Session management, secure password hashing, and OAuth provider configuration."
            }
          ]
        },
        {
          "id": "fs-prisma",
          "label": "prisma/schema.prisma",
          "kind": "file",
          "explanation": "Declarative database schema modeling users, accounts, subscriptions, and relational foreign keys.",
          "codePreview": "model User {\n  id        String   @id @default(uuid())\n  email     String   @unique\n  role      Role     @default(USER)\n  orders    Order[]\n  createdAt DateTime @default(now())\n}"
        },
        {
          "id": "fs-ci",
          "label": ".github/workflows/ci.yml",
          "kind": "file",
          "explanation": "Automated CI/CD pipeline running typecheck, unit tests, Playwright E2E tests, and automated deployment."
        },
        {
          "id": "fs-pkg",
          "label": "package.json",
          "kind": "file",
          "explanation": "Monorepo dependencies, scripts, and build tooling."
        }
      ]
    }
  }
];

export const INTERACTIVE_FLOWCHARTS: InteractiveFlowchart[] = [
  {
    "id": "api-circuit-breaker",
    "name": "Production API Request with Circuit Breaker & Distributed Caching",
    "category": "Resilience & Performance",
    "description": "Traces a high-throughput API request through edge WAF, JWT authorization, distributed Redis caching, circuit breaker failure isolation, and database fallback.",
    "nodes": [
      {
        "id": "node-client-req",
        "label": "1. Client Request (HTTPS GET /api/v1/orders)",
        "kind": "start",
        "explanation": "Client sends an authenticated HTTP request carrying a Bearer JWT and Idempotency-Key.",
        "dataContract": "Headers: { Authorization: \"Bearer <token>\", Idempotency-Key: \"uuid-v4\" }",
        "edgeCases": "Untrusted network, client timeout after 3000ms, expired JWT credentials."
      },
      {
        "id": "node-gateway",
        "label": "2. Edge Gateway (WAF, Rate Limiter & JWT Verification)",
        "kind": "process",
        "explanation": "Inspects IP against rate limiters (Token Bucket), checks WAF rules against SQLi/XSS, and cryptographically validates the RS256 JWT signature.",
        "dataContract": "Input: Raw HTTP Request -> Output: Validated Request with TenantContext",
        "edgeCases": "Rate limit exceeded (returns 429 Too Many Requests), invalid JWT signature (returns 401 Unauthorized)."
      },
      {
        "id": "node-cache-check",
        "label": "3. Distributed Cache Check (Redis Cluster)",
        "kind": "process",
        "explanation": "Queries the Redis in-memory cache key (e.g. orders:tenant:123) to avoid costly database load.",
        "dataContract": "Command: GET orders:tenant:123",
        "edgeCases": "Redis node unreachable (fail-open to database, do not crash application)."
      },
      {
        "id": "node-cache-decision",
        "label": "4. Is Cache Hit?",
        "kind": "decision",
        "explanation": "Checks if cached JSON payload exists and is unexpired.",
        "dataContract": "Boolean: true (Hit) | false (Miss)",
        "edgeCases": "Cache key expiration exactly during concurrent queries (Thundering Herd)."
      },
      {
        "id": "node-cache-return",
        "label": "5A. Return 200 OK from Cache (Sub-2ms)",
        "kind": "end",
        "explanation": "Instant response returned directly from in-memory cache with X-Cache: HIT header, protecting database capacity.",
        "dataContract": "Status: 200 OK | Headers: { X-Cache: \"HIT\", Age: \"42\" }"
      },
      {
        "id": "node-cb-check",
        "label": "5B. Circuit Breaker Evaluation",
        "kind": "process",
        "explanation": "Circuit Breaker monitors downstream database failure rate over a rolling 10-second window.",
        "dataContract": "State: CLOSED (Normal) | OPEN (Tripped) | HALF-OPEN (Testing)",
        "edgeCases": "Downstream database latency spike exceeding timeout threshold."
      },
      {
        "id": "node-cb-decision",
        "label": "6. Is Circuit Breaker Open (Tripped)?",
        "kind": "decision",
        "explanation": "If downstream error rate exceeds 50%, circuit trips to OPEN to prevent cascading collapse of the database.",
        "dataContract": "Boolean: true (Circuit Open / Failing) | false (Circuit Closed / Healthy)"
      },
      {
        "id": "node-cb-fallback",
        "label": "7A. Return Degraded Fallback Response (Fail-Safe)",
        "kind": "end",
        "explanation": "Circuit breaker short-circuits request without calling database. Returns cached stale data or graceful degraded message.",
        "dataContract": "Status: 203 Non-Authoritative Information | Headers: { X-Circuit-Breaker: \"OPEN\" }"
      },
      {
        "id": "node-db-query",
        "label": "7B. Primary Database Query (PostgreSQL Read Replica)",
        "kind": "process",
        "explanation": "Executes indexed SQL query against PostgreSQL read replica inside an isolated connection pool.",
        "dataContract": "Query: SELECT * FROM orders WHERE tenant_id = $1 LIMIT 50",
        "edgeCases": "Deadlock, query execution timeout (bounded to 1500ms)."
      },
      {
        "id": "node-cache-write",
        "label": "8. Write to Cache Asynchronously (TTL: 300s)",
        "kind": "process",
        "explanation": "Stores fresh database result in Redis with a 5-minute time-to-live and random jitter to prevent cache stampedes.",
        "dataContract": "Command: SETEX orders:tenant:123 300 <json>"
      },
      {
        "id": "node-res-fresh",
        "label": "9. Return Fresh 200 OK Response with ETag",
        "kind": "end",
        "explanation": "Returns serialized JSON with ETag and Cache-Control headers for client-side caching.",
        "dataContract": "Status: 200 OK | Headers: { X-Cache: \"MISS\", ETag: \"W/\\\"abc123\\\"\" }"
      }
    ],
    "connections": [
      {
        "from": "node-client-req",
        "to": "node-gateway"
      },
      {
        "from": "node-gateway",
        "to": "node-cache-check"
      },
      {
        "from": "node-cache-check",
        "to": "node-cache-decision"
      },
      {
        "from": "node-cache-decision",
        "to": "node-cache-return",
        "label": "Hit"
      },
      {
        "from": "node-cache-decision",
        "to": "node-cb-check",
        "label": "Miss"
      },
      {
        "from": "node-cb-check",
        "to": "node-cb-decision"
      },
      {
        "from": "node-cb-decision",
        "to": "node-cb-fallback",
        "label": "Open (Tripped)"
      },
      {
        "from": "node-cb-decision",
        "to": "node-db-query",
        "label": "Closed (Healthy)"
      },
      {
        "from": "node-db-query",
        "to": "node-cache-write"
      },
      {
        "from": "node-cache-write",
        "to": "node-res-fresh"
      }
    ],
    "scenarios": [
      {
        "id": "scen-cache-hit",
        "name": "Simulate Cache Hit (P99 < 5ms)",
        "description": "Happy-path cached request. Response served in 2ms without touching downstream services or databases.",
        "activePath": [
          "node-client-req",
          "node-gateway",
          "node-cache-check",
          "node-cache-decision",
          "node-cache-return"
        ],
        "resultType": "success",
        "resultText": "200 OK (Cache HIT) - Database query completely bypassed, saving CPU and query budget."
      },
      {
        "id": "scen-cache-miss",
        "name": "Simulate Cache Miss & DB Read",
        "description": "Cache is cold. Circuit breaker is healthy (CLOSED). Queries database and updates cache for future requests.",
        "activePath": [
          "node-client-req",
          "node-gateway",
          "node-cache-check",
          "node-cache-decision",
          "node-cb-check",
          "node-cb-decision",
          "node-db-query",
          "node-cache-write",
          "node-res-fresh"
        ],
        "resultType": "info",
        "resultText": "200 OK (Cache MISS) - Database queried successfully, Redis populated with 300s TTL."
      },
      {
        "id": "scen-circuit-open",
        "name": "Simulate Database Outage / Circuit Breaker Tripped",
        "description": "Database is overloaded or unresponsive. Circuit Breaker is OPEN. Request immediately returns degraded fallback.",
        "activePath": [
          "node-client-req",
          "node-gateway",
          "node-cache-check",
          "node-cache-decision",
          "node-cb-check",
          "node-cb-decision",
          "node-cb-fallback"
        ],
        "resultType": "warning",
        "resultText": "203 Fallback (Circuit OPEN) - Prevented cascading database failure; returned degraded stale data to user."
      }
    ]
  },
  {
    "id": "oauth-pkce",
    "name": "OAuth 2.0 Authorization Code Flow with PKCE",
    "category": "Security & Identity",
    "description": "Industry-standard authorization flow for Single-Page Apps (SPA) and mobile apps preventing authorization code interception attacks.",
    "nodes": [
      {
        "id": "pkce-1",
        "label": "1. Client generates Code Verifier & SHA-256 Challenge",
        "kind": "start",
        "explanation": "Browser generates a high-entropy cryptographically random string (Code Verifier) and computes its Base64URL(SHA-256) hash (Code Challenge).",
        "dataContract": "code_verifier: random(128) -> code_challenge = BASE64URL(SHA256(code_verifier))"
      },
      {
        "id": "pkce-2",
        "label": "2. Redirect browser to IdP /authorize with Challenge",
        "kind": "process",
        "explanation": "Client sends browser to Identity Provider (IdP) passing client_id, redirect_uri, code_challenge, and code_challenge_method=S256."
      },
      {
        "id": "pkce-3",
        "label": "3. User authenticates & approves scopes",
        "kind": "process",
        "explanation": "User enters credentials, completes Multi-Factor Authentication (MFA), and consents to requested permission scopes."
      },
      {
        "id": "pkce-4",
        "label": "4. IdP redirects back with temporary Authorization Code",
        "kind": "process",
        "explanation": "IdP generates a short-lived single-use authorization code and redirects browser back to client application.",
        "dataContract": "Redirect: https://app.example.com/callback?code=AUTH_CODE_XYZ"
      },
      {
        "id": "pkce-5",
        "label": "5. Client POSTs Auth Code + Code Verifier to /oauth/token",
        "kind": "process",
        "explanation": "Client browser sends direct POST to IdP token endpoint including the original unhashed code_verifier.",
        "dataContract": "POST /oauth/token { code: \"AUTH_CODE_XYZ\", code_verifier: \"ORIGINAL_SECRET\" }"
      },
      {
        "id": "pkce-6",
        "label": "6. Does Code Verifier hash match stored Challenge?",
        "kind": "decision",
        "explanation": "IdP computes SHA-256 on the received verifier and compares it with the challenge received in step 2."
      },
      {
        "id": "pkce-fail",
        "label": "7A. 401 Unauthorized (Interception Detected)",
        "kind": "end",
        "explanation": "If an attacker intercepted the authorization code, they do not possess the code verifier generated in step 1. Token request is rejected."
      },
      {
        "id": "pkce-token",
        "label": "7B. Issue Access Token (JWT) & Refresh Token",
        "kind": "process",
        "explanation": "IdP confirms legitimacy, marks code as consumed, and returns signed JWT access token and refresh token."
      },
      {
        "id": "pkce-api",
        "label": "8. Access Protected Resource API with Bearer Token",
        "kind": "end",
        "explanation": "Client queries backend APIs using Bearer Access Token in Authorization header."
      }
    ],
    "connections": [
      {
        "from": "pkce-1",
        "to": "pkce-2"
      },
      {
        "from": "pkce-2",
        "to": "pkce-3"
      },
      {
        "from": "pkce-3",
        "to": "pkce-4"
      },
      {
        "from": "pkce-4",
        "to": "pkce-5"
      },
      {
        "from": "pkce-5",
        "to": "pkce-6"
      },
      {
        "from": "pkce-6",
        "to": "pkce-fail",
        "label": "Mismatch"
      },
      {
        "from": "pkce-6",
        "to": "pkce-token",
        "label": "Match"
      },
      {
        "from": "pkce-token",
        "to": "pkce-api"
      }
    ],
    "scenarios": [
      {
        "id": "scen-pkce-valid",
        "name": "Simulate Legitimate PKCE Login Flow",
        "description": "Full successful authentication: verifier matches challenge, issuing access and refresh tokens.",
        "activePath": [
          "pkce-1",
          "pkce-2",
          "pkce-3",
          "pkce-4",
          "pkce-5",
          "pkce-6",
          "pkce-token",
          "pkce-api"
        ],
        "resultType": "success",
        "resultText": "Authentication Successful: JWT tokens securely issued and validated."
      },
      {
        "id": "scen-pkce-attack",
        "name": "Simulate Code Interception Attack (Mitigated)",
        "description": "Attacker steals auth code from browser history, but fails because they lack the ephemeral code verifier.",
        "activePath": [
          "pkce-1",
          "pkce-2",
          "pkce-3",
          "pkce-4",
          "pkce-5",
          "pkce-6",
          "pkce-fail"
        ],
        "resultType": "error",
        "resultText": "Attack Blocked (401 Unauthorized): PKCE verification prevented token theft."
      }
    ]
  },
  {
    "id": "cicd-canary",
    "name": "GitOps CI/CD Deployment Pipeline with Canary Rollout",
    "category": "DevOps & SRE",
    "description": "Automated delivery pipeline featuring static security gates, container signing, staging integration tests, and 10% canary traffic rollout with auto-rollback.",
    "nodes": [
      {
        "id": "ci-1",
        "label": "1. Developer Git Push to main (Signed Commit)",
        "kind": "start",
        "explanation": "Developer merges small PR into main branch. Triggers automated CI webhook."
      },
      {
        "id": "ci-2",
        "label": "2. Quality & Security Gates (Lint, Unit Tests, SAST)",
        "kind": "process",
        "explanation": "Runs static type checking, unit tests with coverage threshold (> 80%), and Semgrep/SonarQube SAST scan."
      },
      {
        "id": "ci-3",
        "label": "3. Do Quality & Security Gates Pass?",
        "kind": "decision",
        "explanation": "Validates that zero high/critical vulnerabilities exist and all test assertions pass."
      },
      {
        "id": "ci-fail",
        "label": "4A. Build Blocked: Notify Developer in Slack",
        "kind": "end",
        "explanation": "Pipeline halts immediately. Pull request blocked until flaws are resolved."
      },
      {
        "id": "ci-build",
        "label": "4B. Build & Sign Immutable OCI Image (SBOM Generated)",
        "kind": "process",
        "explanation": "Compiles multi-stage Dockerfile, generates CycloneDX SBOM, and cryptographically signs image using Cosign."
      },
      {
        "id": "ci-staging",
        "label": "5. Deploy to Staging & Run E2E Integration Suite",
        "kind": "process",
        "explanation": "Deploys to ephemeral staging cluster and executes Playwright end-to-end user journeys."
      },
      {
        "id": "ci-canary",
        "label": "6. Canary Deployment (Route 10% Live Traffic)",
        "kind": "process",
        "explanation": "Deploys new version to 1 out of 10 pods. Service mesh routes 10% of real production users to canary."
      },
      {
        "id": "ci-slo-decision",
        "label": "7. Are Canary Error Rate & Latency SLOs Healthy?",
        "kind": "decision",
        "explanation": "Prometheus evaluates error budget over 5-minute observation window (Error rate < 0.1%, p95 latency < 200ms)."
      },
      {
        "id": "ci-rollback",
        "label": "8A. Auto-Rollback: Instant Traffic Revert to Stable",
        "kind": "end",
        "explanation": "Automated rollback triggered within 15 seconds. 100% of traffic restored to previous version; zero user downtime."
      },
      {
        "id": "ci-promote",
        "label": "8B. Promote to 100% Production Rollout",
        "kind": "end",
        "explanation": "Canary passed all health criteria. Rolling update scales new version to 100% of production fleet."
      }
    ],
    "connections": [
      {
        "from": "ci-1",
        "to": "ci-2"
      },
      {
        "from": "ci-2",
        "to": "ci-3"
      },
      {
        "from": "ci-3",
        "to": "ci-fail",
        "label": "Fail"
      },
      {
        "from": "ci-3",
        "to": "ci-build",
        "label": "Pass"
      },
      {
        "from": "ci-build",
        "to": "ci-staging"
      },
      {
        "from": "ci-staging",
        "to": "ci-canary"
      },
      {
        "from": "ci-canary",
        "to": "ci-slo-decision"
      },
      {
        "from": "ci-slo-decision",
        "to": "ci-rollback",
        "label": "SLO Breach"
      },
      {
        "from": "ci-slo-decision",
        "to": "ci-promote",
        "label": "SLO Healthy"
      }
    ],
    "scenarios": [
      {
        "id": "scen-canary-success",
        "name": "Simulate Successful 100% Production Rollout",
        "description": "All CI gates pass, staging verified, and canary runs cleanly with 0% errors, rolling out globally.",
        "activePath": [
          "ci-1",
          "ci-2",
          "ci-3",
          "ci-build",
          "ci-staging",
          "ci-canary",
          "ci-slo-decision",
          "ci-promote"
        ],
        "resultType": "success",
        "resultText": "Deployment Complete: Version promoted to 100% production traffic with zero downtime."
      },
      {
        "id": "scen-canary-rollback",
        "name": "Simulate Canary SLO Breach & Instant Auto-Rollback",
        "description": "Canary release introduces a 2% 500 Internal Error spike. Automated monitoring triggers instant rollback.",
        "activePath": [
          "ci-1",
          "ci-2",
          "ci-3",
          "ci-build",
          "ci-staging",
          "ci-canary",
          "ci-slo-decision",
          "ci-rollback"
        ],
        "resultType": "warning",
        "resultText": "Automated Rollback Executed: 10% canary traffic rolled back in 12s, customer blast radius contained."
      }
    ]
  }
];

export const STRIDE_MATRIX: StrideThreatItem[] = [
  {
    "letter": "S",
    "name": "Spoofing",
    "threatCategory": "Identity & Authentication",
    "definition": "An adversary illegally accesses and uses another principal's credentials (e.g. stolen JWT, forged IP, cloned session cookie).",
    "attackVector": "Attacker replays stolen bearer token or performs credential stuffing to impersonate legitimate customers.",
    "defensiveControls": [
      "Enforce Multi-Factor Authentication (MFA) and FIDO2/WebAuthn hardware keys",
      "Sign and verify asymmetric JWTs with short expiration (15m) and secure HttpOnly cookie storage",
      "Deploy mutual TLS (mTLS) for microservice-to-microservice internal authentication"
    ],
    "verificationTest": "Negative integration test asserting requests with forged signatures, expired tokens, or altered claims return HTTP 401."
  },
  {
    "letter": "T",
    "name": "Tampering",
    "threatCategory": "Data & Payload Integrity",
    "definition": "Unauthorized modification of data in transit, on disk, or inside database stores (e.g. altering order prices in HTTP POST).",
    "attackVector": "Attacker modifies parameter from price=999 to price=1 in checkout payload or tampers with SQL database tables.",
    "defensiveControls": [
      "Cryptographically sign payloads using HMAC-SHA256 with secret keys",
      "Recalculate order prices server-side from authoritative database records, never trusting client totals",
      "Enforce TLS 1.3 encryption with Perfect Forward Secrecy on all communication channels"
    ],
    "verificationTest": "Automated test asserting client-submitted price fields are ignored and server-authoritative pricing rules are applied."
  },
  {
    "letter": "R",
    "name": "Repudiation",
    "threatCategory": "Accountability & Non-Repudiation",
    "definition": "A user denies having performed an action because the system lacks sufficient tamper-evident audit logs and proof.",
    "attackVector": "Customer executes wire transfer and later claims the system made an unauthorized transaction.",
    "defensiveControls": [
      "Maintain append-only, tamper-evident audit logs with cryptographic chaining (WORM storage)",
      "Record timestamp, authenticated user ID, client IP, user agent, and digital signature for sensitive operations",
      "Centralize audit logs into write-once S3 buckets with Object Lock enabled"
    ],
    "verificationTest": "Automated assertion that every financial mutation generates an immutable audit event containing actor ID and signature."
  },
  {
    "letter": "I",
    "name": "Information Disclosure",
    "threatCategory": "Data Privacy & Confidentiality",
    "definition": "Exposure of sensitive data (PII, tokens, database credentials, passwords) to unauthorized parties.",
    "attackVector": "Uncaught backend exception dumps full SQL database query, stack trace, and DB credentials to user browser.",
    "defensiveControls": [
      "Generic error envelopes in production: return correlation IDs, never stack traces or raw errors",
      "Encrypt sensitive data at rest using AES-256 GCM with customer-managed keys (KMS)",
      "Sanitize all structured log output to redact credit cards, passwords, and personal identifiers (PII)"
    ],
    "verificationTest": "Fuzz testing triggering internal exceptions and verifying that HTTP 500 response contains zero stack trace leaks."
  },
  {
    "letter": "D",
    "name": "Denial of Service",
    "threatCategory": "Availability & Resource Exhaustion",
    "definition": "Degrading or denying service availability to legitimate users by consuming CPU, memory, database connections, or bandwidth.",
    "attackVector": "Attacker floods unauthenticated API endpoints with complex GraphQL queries or massive payload uploads.",
    "defensiveControls": [
      "Deploy Edge WAF with automated DDoS protection and Token Bucket rate limiters",
      "Enforce strict request payload size limits, query complexity limits, and database timeouts",
      "Implement Circuit Breakers and shed non-critical load during saturation spikes"
    ],
    "verificationTest": "Load testing asserting that requests exceeding 100 req/min return HTTP 429 Too Many Requests within 10ms."
  },
  {
    "letter": "E",
    "name": "Elevation of Privilege",
    "threatCategory": "Authorization & Access Control",
    "definition": "An adversary with standard user permissions gains administrative or higher-level access (e.g. IDOR, BOLA, role parameter tampering).",
    "attackVector": "Regular user changes account_id or role=admin in PATCH /api/users/me payload to gain root permissions.",
    "defensiveControls": [
      "Enforce server-side role and tenant-boundary authorization on every protected route",
      "Protect against IDOR: verify that requesting user explicitly owns the requested resource ID",
      "Employ the Principle of Least Privilege: strip administrative capabilities from runtime services"
    ],
    "verificationTest": "Matrix authorization tests confirming User A cannot view, edit, or delete resources belonging to User B (HTTP 403 Forbidden)."
  }
];

export const CLOUD_ARCHITECTURE_TIERS: ArchitectureTier[] = [
  {
    "id": "tier-edge",
    "name": "1. Edge & Global CDN Tier",
    "role": "Global traffic ingress, DDoS mitigation, TLS 1.3 termination, and static asset edge caching.",
    "techStack": [
      "Cloudflare / CloudFront",
      "Edge WAF",
      "Anycast DNS",
      "Geo-distributed POPs"
    ],
    "failureModes": "Edge provider outage (mitigate via multi-CDN failover and DNS health checks).",
    "scalingStrategy": "Globally distributed Anycast routing absorbing volumetric DDoS attacks at edge.",
    "securityBoundary": "Inspects raw public internet traffic, drops malformed packets, and enforces bot challenges."
  },
  {
    "id": "tier-gateway",
    "name": "2. Ingress & API Gateway Tier",
    "role": "Centralized request routing, rate limiting, JWT token cryptographic validation, and SSL offloading.",
    "techStack": [
      "Envoy Proxy",
      "Kong Gateway",
      "AWS ALB / Traefik",
      "OpenTelemetry Exporter"
    ],
    "failureModes": "Gateway saturation (mitigate via horizontal auto-scaling and rate-limiting limits).",
    "scalingStrategy": "Stateless proxy instances autoscaled on active TCP connections and CPU utilization.",
    "securityBoundary": "Primary Trust Boundary: transforms untrusted internet requests into verified authenticated internal calls."
  },
  {
    "id": "tier-services",
    "name": "3. Microservices & Business Logic Tier",
    "role": "Core business domain logic execution, use cases, validation, and transaction orchestration.",
    "techStack": [
      "Kubernetes (EKS/GKE)",
      "Go / Node.js / Java",
      "gRPC Service Mesh (Linkerd/Istio)",
      "Docker"
    ],
    "failureModes": "Service crash or dependency deadlock (mitigate with liveness probes and circuit breakers).",
    "scalingStrategy": "Horizontal Pod Autoscaler (HPA) scaling pods based on CPU, memory, and custom request rate metrics.",
    "securityBoundary": "Internal mutual TLS (mTLS) with zero-trust service identity verification (SPIFFE/SPIRE)."
  },
  {
    "id": "tier-messaging",
    "name": "4. Messaging & Event Streaming Tier",
    "role": "Asynchronous event streaming, background task queues, decouple services, and saga choreography.",
    "techStack": [
      "Apache Kafka",
      "RabbitMQ",
      "AWS SQS/SNS",
      "Redis PubSub"
    ],
    "failureModes": "Broker partition or consumer lag (mitigate with Dead Letter Queues and partition rebalancing).",
    "scalingStrategy": "Partition scaling in Kafka allowing parallel consumption across consumer groups.",
    "securityBoundary": "SASL/SCRAM authentication, TLS encrypted channels, and granular topic ACLs."
  },
  {
    "id": "tier-storage",
    "name": "5. Persistence & Database Tier",
    "role": "Authoritative state persistence, relational transactions, document indexing, and object storage.",
    "techStack": [
      "PostgreSQL (Aurora)",
      "Redis Cluster",
      "AWS S3",
      "Elasticsearch / OpenSearch"
    ],
    "failureModes": "Primary node hardware failure (mitigate with automated multi-AZ failover < 30s).",
    "scalingStrategy": "Read replicas for read-heavy scaling; sharding or partitioning for massive write scaling.",
    "securityBoundary": "Isolated private VPC subnets with no public IP addresses; AES-256 encryption at rest."
  },
  {
    "id": "tier-observability",
    "name": "6. SRE, Observability & Telemetry Tier",
    "role": "Continuous metric collection, distributed trace aggregation, centralized structured logging, and alerting.",
    "techStack": [
      "OpenTelemetry Collector",
      "Prometheus",
      "Grafana",
      "Jaeger",
      "Alertmanager"
    ],
    "failureModes": "Telemetry pipeline backpressure (mitigate with tail sampling and buffering).",
    "scalingStrategy": "Distributed collector agents with head/tail sampling for high-volume traces.",
    "securityBoundary": "Strict telemetry redaction removing PII and credentials prior to ingestion."
  }
];

export const SECURITY_COMPONENTS: SecurityComponent[] = [
  {
    "id": "client",
    "label": "Client / Browser App",
    "zone": "External",
    "explanation": "Treat every client as untrusted: users can alter requests, replay actions, and inspect data sent to the device.",
    "controls": [
      "Do not embed secrets or rely on client-side authorization",
      "Validate inputs again at the server boundary",
      "Minimize sensitive data returned to the client"
    ]
  },
  {
    "id": "api",
    "label": "Public API Gateway",
    "zone": "Trust boundary",
    "explanation": "The API Gateway is the primary trust boundary where identity, rate limits, schema, and authorization are checked.",
    "controls": [
      "Use authenticated transport (TLS 1.3) and explicit request schemas",
      "Authorize each action against the target resource",
      "Apply bounded request sizes, timeouts, and abuse controls"
    ]
  },
  {
    "id": "identity",
    "label": "Identity Provider (OAuth/OIDC)",
    "zone": "Service",
    "explanation": "Identity infrastructure establishes verified user principals and cryptographically signed session tokens.",
    "controls": [
      "Enforce OAuth 2.0 with PKCE for single-page and mobile clients",
      "Define session lifetime, rotation, and revocation",
      "Protect administrative and service identities with least privilege"
    ]
  },
  {
    "id": "service",
    "label": "Application Microservice",
    "zone": "Service",
    "explanation": "Business logic enforces domain invariants and permission checks before reading or changing protected state.",
    "controls": [
      "Keep authorization close to protected operations",
      "Make sensitive actions auditable without logging secrets",
      "Use idempotency and transaction boundaries deliberately"
    ]
  },
  {
    "id": "data",
    "label": "Relational & Cache Stores",
    "zone": "Service",
    "explanation": "Persistent stores contain business assets whose access, retention, encryption, backup, and deletion require explicit controls.",
    "controls": [
      "Use separate least-privilege service identities",
      "Encrypt, retain, and delete according to data privacy requirements",
      "Test backup restoration and access auditing"
    ]
  },
  {
    "id": "build",
    "label": "Build Pipeline & CI/CD",
    "zone": "Service",
    "explanation": "The build pipeline is a privileged system: its inputs, permissions, secrets, and artifacts affect every deployment.",
    "controls": [
      "Limit CI permissions and scope short-lived credentials",
      "Inventory dependencies with SBOM and preserve artifact provenance",
      "Promote reviewed, immutable artifacts through controlled releases"
    ]
  }
];

export const SECURE_DELIVERY: DeliveryStage[] = [
  {
    "id": "plan",
    "label": "Plan & Elicit",
    "explanation": "Define security, privacy, and compliance requirements alongside functional user stories.",
    "controls": [
      "Assign security ownership",
      "Define data classifications",
      "Set vulnerability reporting path"
    ]
  },
  {
    "id": "model",
    "label": "Threat Model",
    "explanation": "Model trust boundaries, data flows, and assets; prioritize plausible threats with STRIDE.",
    "controls": [
      "Identify trust boundaries",
      "Map mitigations to owners",
      "Revisit model when architecture changes"
    ]
  },
  {
    "id": "implement",
    "label": "Build & Code",
    "explanation": "Use safe-by-default libraries, parameterized queries, and defensive coding patterns.",
    "controls": [
      "Enforce secure code review",
      "Keep secrets out of source code",
      "Pin and scan dependencies"
    ]
  },
  {
    "id": "verify",
    "label": "Test & Verify",
    "explanation": "Validate security controls with unit tests, integration tests, SAST, DAST, and ASVS criteria.",
    "controls": [
      "Run negative authorization tests",
      "Automate SCA vulnerability scans",
      "Verify against OWASP ASVS"
    ]
  },
  {
    "id": "release",
    "label": "Secure Release",
    "explanation": "Ship signed container artifacts with provenance via automated zero-downtime canary rollouts.",
    "controls": [
      "Verify container image signature",
      "Generate and publish SBOM",
      "Establish automated rollback triggers"
    ]
  },
  {
    "id": "operate",
    "label": "Operate & Monitor",
    "explanation": "Monitor the 4 Golden Signals, maintain incident runbooks, and protect access to logs.",
    "controls": [
      "Alert on SLO budget burn rates",
      "Protect log access and retention",
      "Practice disaster recovery drills"
    ]
  },
  {
    "id": "respond",
    "label": "Incident & Patch",
    "explanation": "Triage vulnerabilities and incidents, mitigate customer risk, and conduct blameless post-mortems.",
    "controls": [
      "Define on-call escalation paths",
      "Verify security patches with regression tests",
      "Track post-mortem actions to closure"
    ]
  }
];

export const ENGINEERING_REFERENCES: EngineeringReference[] = [
  {
    "id": "nist-ssdf",
    "title": "Secure Software Development Framework (SSDF), SP 800-218 v1.1",
    "publisher": "NIST",
    "href": "https://csrc.nist.gov/pubs/sp/800/218/final",
    "note": "Recommends core high-level secure development practices integrated across the software life cycle."
  },
  {
    "id": "cisa-sbd",
    "title": "Secure by Design Guidance & Principles",
    "publisher": "CISA",
    "href": "https://www.cisa.gov/securebydesign",
    "note": "Guidance urging software manufacturers to take ownership of customer security outcomes and safe defaults."
  },
  {
    "id": "owasp-asvs",
    "title": "Application Security Verification Standard (ASVS v5.0)",
    "publisher": "OWASP",
    "href": "https://asvs.owasp.org/",
    "note": "Comprehensive framework of testable security requirements for web applications and web services."
  },
  {
    "id": "threat-modeling",
    "title": "Threat Modeling Cheat Sheet & Manifesto",
    "publisher": "OWASP",
    "href": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
    "note": "Standardized methodology for identifying, ranking, and mitigating security threats using STRIDE and DFDs."
  },
  {
    "id": "sre-slo",
    "title": "Service Level Objectives & Error Budgets",
    "publisher": "Google SRE",
    "href": "https://sre.google/sre-book/service-level-objectives/",
    "note": "Framework for metric modeling, defining SLIs, setting SLOs, and balancing velocity with reliability."
  },
  {
    "id": "sre-monitoring",
    "title": "Monitoring Distributed Systems & Alerting",
    "publisher": "Google SRE",
    "href": "https://sre.google/sre-book/monitoring-distributed-systems/",
    "note": "Google principles on the 4 Golden Signals, alert hygiene, runbooks, and avoiding pager fatigue."
  },
  {
    "id": "otel",
    "title": "OpenTelemetry Signals (Traces, Metrics, Logs)",
    "publisher": "OpenTelemetry",
    "href": "https://opentelemetry.io/docs/concepts/signals/",
    "note": "Cloud-native vendor-neutral standard for collecting, processing, and correlating telemetry data."
  },
  {
    "id": "dora",
    "title": "DORA Capabilities & DevOps Research",
    "publisher": "DORA",
    "href": "https://dora.dev/capabilities/",
    "note": "Empirical research identifying key capabilities that drive organizational delivery speed and stability."
  },
  {
    "id": "wcag",
    "title": "Web Content Accessibility Guidelines (WCAG 2.2)",
    "publisher": "W3C WAI",
    "href": "https://www.w3.org/WAI/standards-guidelines/wcag/",
    "note": "International technical standard for making web interfaces accessible to people with disabilities."
  }
];

export const PROJECT_STRUCTURE: ProjectNode = PROJECT_STRUCTURES[0].root;

export const REQUEST_FLOW: FlowNode[] = INTERACTIVE_FLOWCHARTS[0].nodes;

// --- UML Sequence Diagram Data ---
export interface SequenceMessage {
  id: string;
  from: string;
  to: string;
  label: string;
  type: 'sync' | 'async' | 'reply';
  detail: string;
}

export interface SequenceLifeline {
  id: string;
  name: string;
  role: string;
}

export interface UmlSequenceDiagram {
  id: string;
  title: string;
  description: string;
  lifelines: SequenceLifeline[];
  messages: SequenceMessage[];
}

export const ORDER_SEQUENCE_DIAGRAM: UmlSequenceDiagram = {
  id: 'order-fulfillment-seq',
  title: 'Distributed Order Checkout & Payment Saga',
  description: 'Traces the chronological message sequence between browser client, API gateway, authorization service, order microservice, payment processor, and Kafka event streaming.',
  lifelines: [
    { id: 'client', name: 'Browser Client', role: 'Single-Page App' },
    { id: 'gateway', name: 'API Gateway', role: 'WAF & Rate Limiting' },
    { id: 'auth', name: 'Auth Service', role: 'RS256 JWT Validator' },
    { id: 'order', name: 'Order Service', role: 'Business Logic & State' },
    { id: 'payment', name: 'Payment Gateway', role: 'Stripe / Bank API' },
    { id: 'kafka', name: 'Kafka Event Bus', role: 'Distributed Commit Log' }
  ],
  messages: [
    {
      id: 'm1',
      from: 'client',
      to: 'gateway',
      label: '1. POST /api/v1/orders { cartId, total }',
      type: 'sync',
      detail: 'Client initiates checkout with Bearer JWT token and Idempotency-Key header.'
    },
    {
      id: 'm2',
      from: 'gateway',
      to: 'auth',
      label: '2. VerifyToken(Bearer JWT)',
      type: 'sync',
      detail: 'Gateway delegates cryptographic signature and expiration check to Auth service.'
    },
    {
      id: 'm3',
      from: 'auth',
      to: 'gateway',
      label: '3. 200 OK: ValidClaims { userId, role }',
      type: 'reply',
      detail: 'Auth service confirms principal legitimacy and returns verified tenant context.'
    },
    {
      id: 'm4',
      from: 'gateway',
      to: 'order',
      label: '4. CreateOrder(userId, cartId, idempotencyKey)',
      type: 'sync',
      detail: 'Gateway forwards authenticated request over gRPC to Order domain service.'
    },
    {
      id: 'm5',
      from: 'order',
      to: 'payment',
      label: '5. AuthorizeCharge($149.00, cardToken)',
      type: 'sync',
      detail: 'Order service requests synchronous payment capture before state finalization.'
    },
    {
      id: 'm6',
      from: 'payment',
      to: 'order',
      label: '6. 201 Created: ChargeAuthorized(tx_891)',
      type: 'reply',
      detail: 'Payment gateway verifies balance and issues immutable transaction reference.'
    },
    {
      id: 'm7',
      from: 'order',
      to: 'kafka',
      label: '7. Publish("order.created", { orderId, amount })',
      type: 'async',
      detail: 'Transactional Outbox publishes domain event to Kafka for inventory, notifications, and analytics.'
    },
    {
      id: 'm8',
      from: 'order',
      to: 'gateway',
      label: '8. 201 Created: OrderDTO { orderId, status: "CONFIRMED" }',
      type: 'reply',
      detail: 'Order service returns created order entity with 201 status code.'
    },
    {
      id: 'm9',
      from: 'gateway',
      to: 'client',
      label: '9. HTTP 201 JSON { success: true, orderId: "ord_102" }',
      type: 'reply',
      detail: 'Client receives confirmation response with ETag and order identifier.'
    }
  ]
};

// --- Gang of Four Design Patterns Data ---
export interface DesignPatternItem {
  id: string;
  name: string;
  category: 'Creational' | 'Structural' | 'Behavioral';
  problemDescription: string;
  solutionDescription: string;
  beforeCode: string;
  afterCode: string;
  keyBenefits: string[];
}

export const DESIGN_PATTERNS_CATALOG: DesignPatternItem[] = [
  {
    id: 'pattern-strategy',
    name: 'Strategy Pattern',
    category: 'Behavioral',
    problemDescription: 'Tight coupling from giant switch/if-else chains when calculating prices, shipping rates, or handling different payment gateways.',
    solutionDescription: 'Encapsulate each algorithm inside a dedicated strategy class conforming to a shared interface; swap dynamically at runtime.',
    beforeCode: `// Anti-pattern: Rigid switch statement violating Open/Closed Principle
class PaymentService {
  processPayment(type: string, amount: number) {
    if (type === 'stripe') {
      // 50 lines of Stripe API calls
    } else if (type === 'paypal') {
      // 50 lines of PayPal API calls
    } else if (type === 'crypto') {
      // 50 lines of Web3 wallet calls
    } else {
      throw new Error('Unsupported payment');
    }
  }
}`,
    afterCode: `// Clean Strategy Pattern: Easily extensible without altering existing code
interface PaymentStrategy {
  pay(amount: number): Promise<PaymentReceipt>;
}

class StripeStrategy implements PaymentStrategy {
  async pay(amount: number) { /* Stripe logic */ return new PaymentReceipt(); }
}

class PayPalStrategy implements PaymentStrategy {
  async pay(amount: number) { /* PayPal logic */ return new PaymentReceipt(); }
}

class PaymentProcessor {
  constructor(private strategy: PaymentStrategy) {}
  setStrategy(strategy: PaymentStrategy) { this.strategy = strategy; }
  execute(amount: number) { return this.strategy.pay(amount); }
}`,
    keyBenefits: ['Open for extension, closed for modification (OCP)', 'Eliminates conditional branching code smells', 'Makes payment implementations independently unit-testable']
  },
  {
    id: 'pattern-factory',
    name: 'Factory Method Pattern',
    category: 'Creational',
    problemDescription: 'Client code tightly coupled to concrete constructors using "new ConcreteClass()", making testing and vendor changes painful.',
    solutionDescription: 'Delegate object creation to a specialized factory method or class, returning abstract interfaces.',
    beforeCode: `// Anti-pattern: Direct instantiation couples consumer to concrete vendor
function notifyUser(type: string, msg: string) {
  if (type === 'email') {
    const sender = new SendGridEmailSender('apikey_123');
    sender.sendEmail(msg);
  } else if (type === 'sms') {
    const sender = new TwilioSmsSender('sid_456');
    sender.sendSms(msg);
  }
}`,
    afterCode: `// Factory Method: Decoupled creation behind a common contract
interface Notifier {
  send(message: string): Promise<void>;
}

class NotifierFactory {
  static create(channel: 'email' | 'sms'): Notifier {
    switch (channel) {
      case 'email': return new SendGridAdapter();
      case 'sms': return new TwilioAdapter();
      default: throw new Error('Unsupported channel');
    }
  }
}

// Consumer depends only on abstraction
const notifier = NotifierFactory.create(user.preference);
await notifier.send("Your order has shipped!");`,
    keyBenefits: ['Decouples object creation from object business consumption', 'Centralizes configuration and secret injection', 'Enables easy mock injection during testing']
  },
  {
    id: 'pattern-observer',
    name: 'Observer / PubSub Pattern',
    category: 'Behavioral',
    problemDescription: 'A single operation (e.g. User Signup) directly calls email senders, analytics trackers, CRM syncs, and bonus credit engines synchronously.',
    solutionDescription: 'Define a one-to-many subscription model so events are broadcast to decoupled listener handlers.',
    beforeCode: `// Anti-pattern: High coupling - any new signup side-effect requires editing this core service
class UserService {
  async register(email: string) {
    const user = await db.users.create({ email });
    await emailSender.sendWelcome(user);
    await analytics.trackSignup(user);
    await crm.syncCustomer(user);
    await referral.awardCredit(user);
    return user;
  }
}`,
    afterCode: `// Clean Observer Pattern: Decoupled event emission
interface DomainEvent { name: string; payload: unknown; }

class EventEmitter {
  private listeners: Record<string, ((event: any) => Promise<void>)[]> = {};
  on(event: string, fn: (e: any) => Promise<void>) {
    (this.listeners[event] = this.listeners[event] || []).push(fn);
  }
  async emit(event: string, payload: any) {
    await Promise.all((this.listeners[event] || []).map(fn => fn(payload)));
  }
}

// Core service only publishes the domain event
await events.emit('user.registered', { userId: user.id });`,
    keyBenefits: ['Zero coupling between core domain logic and secondary side-effects', 'Side effects can be added or removed without touching core business code', 'Enables asynchronous execution in background queues']
  },
  {
    id: 'pattern-decorator',
    name: 'Decorator Pattern',
    category: 'Structural',
    problemDescription: 'Need to add cross-cutting concerns (logging, caching, metrics, rate-limiting) to existing services without altering their code or sub-classing.',
    solutionDescription: 'Wrap the original component inside decorator instances that implement the identical interface and augment behavior.',
    beforeCode: `// Anti-pattern: Pollution of core business logic with caching and telemetry boilerplate
class ProductService {
  async getProduct(id: string) {
    console.log("Fetching product:", id);
    const cached = await redis.get(id);
    if (cached) return JSON.parse(cached);
    const p = await db.query(id);
    await redis.set(id, JSON.stringify(p));
    return p;
  }
}`,
    afterCode: `// Clean Decorator: Pure single-responsibility wrapping
interface IProductService { getProduct(id: string): Promise<Product>; }

class DatabaseProductService implements IProductService {
  async getProduct(id: string) { return await db.query(id); }
}

class CachedProductService implements IProductService {
  constructor(private inner: IProductService, private cache: Cache) {}
  async getProduct(id: string) {
    const hit = await this.cache.get(id);
    if (hit) return hit;
    const res = await this.inner.getProduct(id);
    await this.cache.set(id, res);
    return res;
  }
}`,
    keyBenefits: ['Single Responsibility Principle (SRP) maintained', 'Add or remove features dynamically at runtime without inheritance', 'Easy to chain multiple decorators (Logging -> Caching -> Core)']
  }
];

// --- System Design Capacity & Sizing Presets ---
export interface CapacityPreset {
  id: string;
  name: string;
  description: string;
  dau: number;
  readsPerUser: number;
  writesPerUser: number;
  payloadSizeKb: number;
}

export const CAPACITY_PRESETS: CapacityPreset[] = [
  {
    id: 'social-feed',
    name: 'Social Media Timeline (e.g. Twitter / X)',
    description: 'High-read, low-write social stream with 50M DAU and 100:1 read-to-write ratio.',
    dau: 50000000,
    readsPerUser: 80,
    writesPerUser: 2,
    payloadSizeKb: 5
  },
  {
    id: 'ecommerce',
    name: 'Global E-Commerce Marketplace',
    description: 'Medium concurrency with large product search queries and transactional checkouts.',
    dau: 10000000,
    readsPerUser: 25,
    writesPerUser: 3,
    payloadSizeKb: 15
  },
  {
    id: 'iot-telemetry',
    name: 'IoT Telemetry Fleet Ingestion',
    description: 'Write-heavy streaming workload with continuous sensor uploads.',
    dau: 5000000,
    readsPerUser: 1,
    writesPerUser: 120,
    payloadSizeKb: 2
  }
];

// --- Architecture Decision Records (ADRs) ---
export interface AdrDocument {
  id: string;
  title: string;
  status: 'ACCEPTED' | 'PROPOSED' | 'SUPERSEDED';
  date: string;
  context: string;
  decision: string;
  consequences: {
    positive: string[];
    negative: string[];
  };
}

export const SAMPLE_ADRS: AdrDocument[] = [
  {
    id: 'adr-001',
    title: 'ADR-001: Adopt Modular Monolith over Microservices for Phase 1',
    status: 'ACCEPTED',
    date: '2026-03-15',
    context: 'The engineering team consists of 8 developers building a new SaaS platform. Microservices introduce distributed transactions, network latency, and significant Kubernetes operational overhead before domain boundaries are fully understood.',
    decision: 'We will build a single deployable Modular Monolith using strictly bounded module packages (Go / TypeScript). Inter-module calls will use in-memory function interfaces with no direct database table sharing.',
    consequences: {
      positive: [
        'Single repository, unified build pipeline, and straightforward local development',
        'ACID database transactions without distributed saga coordination',
        'Can easily extract modules into microservices later once traffic and domain boundaries mature'
      ],
      negative: [
        'All modules must deploy together on the same release cadence',
        'Shared memory space requires discipline to prevent memory leaks in one module affecting others'
      ]
    }
  },
  {
    id: 'adr-002',
    title: 'ADR-002: Use PostgreSQL with JSONB for Primary Relational & Semi-Structured Data',
    status: 'ACCEPTED',
    date: '2026-05-20',
    context: 'We require ACID transactions for customer billing alongside flexible schema storage for dynamic custom form fields and audit payloads.',
    decision: 'We will use PostgreSQL as our primary database engine, utilizing relational tables for core financial entities and JSONB columns with GIN indexing for flexible document fields, avoiding the operational overhead of running a secondary MongoDB cluster.',
    consequences: {
      positive: [
        'Single database engine to operate, backup, monitor, and scale',
        'Strong ACID transaction guarantees across both relational and JSONB attributes',
        'GIN indexes provide millisecond query performance on nested JSON properties'
      ],
      negative: [
        'JSONB fields lack compile-time schema validation and require application-level validation',
        'Complex analytical aggregations across huge JSONB datasets require careful query tuning'
      ]
    }
  }
];

// --- Software Engineering Scenario Assessment Quiz ---
export interface QuizQuestion {
  id: string;
  scenario: string;
  question: string;
  options: { id: string; text: string; isCorrect: boolean; explanation: string }[];
}

export const SE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    scenario: 'During a cross-datacenter network fiber cut, Node A and Node B cannot communicate. An e-commerce customer attempts to withdraw funds on Node A.',
    question: 'According to the CAP Theorem, if the system chooses Consistency (C) over Availability (A), what must Node A do?',
    options: [
      {
        id: 'o1',
        text: 'Reject or delay the transaction and return an error (e.g. HTTP 503)',
        isCorrect: true,
        explanation: 'Correct! Choosing Consistency in a network partition requires rejecting writes until consensus can be verified across partitions to prevent split-brain double-spending.'
      },
      {
        id: 'o2',
        text: 'Accept the transaction locally and reconcile whenever the network reconnects',
        isCorrect: false,
        explanation: 'Incorrect. Accepting writes locally without quorum chooses Availability (A), which risks inconsistent state (double-spending).'
      },
      {
        id: 'o3',
        text: 'Automatically convert the database from SQL to NoSQL',
        isCorrect: false,
        explanation: 'Incorrect. The CAP theorem is a fundamental law of distributed physics; database type does not bypass network partitions.'
      }
    ]
  },
  {
    id: 'q2',
    scenario: 'A mobile user presses "Confirm Payment" in an app. The cell tower drops the connection after the server charged the credit card, but before the client received the HTTP 200 response.',
    question: 'What architectural mechanism guarantees that the user\'s automatic retry does not double-charge them?',
    options: [
      {
        id: 'o1',
        text: 'Client-side random timeout delays',
        isCorrect: false,
        explanation: 'Incorrect. Delays do not prevent duplicate state mutations on the server.'
      },
      {
        id: 'o2',
        text: 'Idempotency-Key header verified server-side in a distributed cache / database',
        isCorrect: true,
        explanation: 'Correct! An Idempotency-Key generated by the client allows the server to recognize the retry and return the saved original payment receipt without charging again.'
      },
      {
        id: 'o3',
        text: 'Switching the HTTP method from POST to GET',
        isCorrect: false,
        explanation: 'Incorrect. GET is for safe reads, not payment mutations.'
      }
    ]
  },
  {
    id: 'q3',
    scenario: 'A domain service directly imports PrismaClient and runs raw SQL queries inside its business calculation functions.',
    question: 'Which of the SOLID principles is directly violated, and what is the primary consequence?',
    options: [
      {
        id: 'o1',
        text: 'Dependency Inversion Principle (DIP); the domain logic cannot be unit-tested without a live database',
        isCorrect: true,
        explanation: 'Correct! High-level business rules must depend on abstractions (repository interfaces), not low-level database libraries like Prisma.'
      },
      {
        id: 'o2',
        text: 'Liskov Substitution Principle (LSP); subclasses cannot override constructors',
        isCorrect: false,
        explanation: 'Incorrect. LSP applies to subtype behavior, not database coupling.'
      },
      {
        id: 'o3',
        text: 'Open/Closed Principle; methods cannot have default parameters',
        isCorrect: false,
        explanation: 'Incorrect. Default parameters do not violate OCP.'
      }
    ]
  }
];
