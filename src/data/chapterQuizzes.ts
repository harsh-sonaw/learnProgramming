import { QuizQuestion } from './softwareEngineering';

export const CHAPTER_QUIZZES: Record<string, QuizQuestion[]> = {
  "sdlc-methodologies": [
    {
      "id": "sdlc-1",
      "scenario": "A startup is building an innovative consumer app where market demand and user behavior evolve every week.",
      "question": "Which software development lifecycle is best suited for this high level of uncertainty?",
      "options": [
        {
          "id": "o1",
          "text": "Waterfall with sequential phase-gate approvals",
          "isCorrect": false,
          "explanation": "Waterfall assumes static requirements and discourages changes mid-flight."
        },
        {
          "id": "o2",
          "text": "Agile (Scrum or Kanban) with iterative sprints and continuous feedback",
          "isCorrect": true,
          "explanation": "Correct! Agile is specifically designed to navigate uncertainty through small iterations and fast learning."
        },
        {
          "id": "o3",
          "text": "Rigid 12-month contract negotiation cycles",
          "isCorrect": false,
          "explanation": "Lengthy contract cycles delay validation and increase risk."
        }
      ]
    },
    {
      "id": "sdlc-2",
      "scenario": "A Scrum development team commits to 40 story points per sprint, but consistently delivers only 20.",
      "question": "What is the recommended agile remediation for this team?",
      "options": [
        {
          "id": "o1",
          "text": "Use historical velocity (20 points) for realistic planning and break stories into smaller vertical slices",
          "isCorrect": true,
          "explanation": "Correct! Velocity should be derived from empirical historical data, not wishful thinking."
        },
        {
          "id": "o2",
          "text": "Cancel retrospectives and increase working hours",
          "isCorrect": false,
          "explanation": "Cancelling retrospectives hides systemic delivery bottlenecks."
        },
        {
          "id": "o3",
          "text": "Extend sprint duration to 3 months",
          "isCorrect": false,
          "explanation": "Lengthening sprints delays feedback loops and amplifies delivery risk."
        }
      ]
    },
    {
      "id": "sdlc-3",
      "scenario": "In Kanban, tasks are piling up in the 'Code Review' column while developers keep picking up new tasks.",
      "question": "Which Kanban practice will clear this bottleneck?",
      "options": [
        {
          "id": "o1",
          "text": "Enforce Work-In-Progress (WIP) limits on Code Review and swarm on pending PRs",
          "isCorrect": true,
          "explanation": "Correct! WIP limits force the team to stop starting and start finishing."
        },
        {
          "id": "o2",
          "text": "Increase the WIP limit to infinity",
          "isCorrect": false,
          "explanation": "Infinite WIP leads to multitasking and long lead times."
        },
        {
          "id": "o3",
          "text": "Stop doing code reviews altogether",
          "isCorrect": false,
          "explanation": "Skipping reviews degrades quality and introduces defects."
        }
      ]
    },
    {
      "id": "sdlc-4",
      "scenario": "Extreme Programming (XP) advocates for pair programming and Test-Driven Development (TDD).",
      "question": "What is the primary architectural benefit of writing unit tests first?",
      "options": [
        {
          "id": "o1",
          "text": "It forces modular, loosely coupled interface design and provides rapid defect feedback",
          "isCorrect": true,
          "explanation": "Correct! TDD is a design tool that naturally creates decoupled, testable components."
        },
        {
          "id": "o2",
          "text": "It eliminates the need for any integration or security testing",
          "isCorrect": false,
          "explanation": "Unit tests are only the base of the testing pyramid."
        },
        {
          "id": "o3",
          "text": "It doubles server CPU performance automatically",
          "isCorrect": false,
          "explanation": "TDD verifies correctness and architecture, not hardware speed."
        }
      ]
    }
  ],
  "requirements-engineering": [
    {
      "id": "req-1",
      "scenario": "A stakeholder submits a requirement: 'The checkout page must load quickly.'",
      "question": "Why is this requirement inadequate according to FURPS+ and engineering standards?",
      "options": [
        {
          "id": "o1",
          "text": "It is subjective and lacks quantifiable metrics (e.g. P99 latency < 250ms under 500 concurrent users)",
          "isCorrect": true,
          "explanation": "Correct! Non-functional requirements must be objectively measurable and testable."
        },
        {
          "id": "o2",
          "text": "Checkout pages do not need performance requirements",
          "isCorrect": false,
          "explanation": "Checkout is business-critical."
        },
        {
          "id": "o3",
          "text": "Requirements must be written exclusively in binary code",
          "isCorrect": false,
          "explanation": "Requirements must be clear to human stakeholders and engineers."
        }
      ]
    },
    {
      "id": "req-2",
      "scenario": "A developer drafts a story: 'Create a PostgreSQL index on the orders table.'",
      "question": "How should this be refactored into a proper user story?",
      "options": [
        {
          "id": "o1",
          "text": "Frame it around user value: 'As a customer, I want to view my past orders instantly so I can track delivery.'",
          "isCorrect": true,
          "explanation": "Correct! Stories articulate persona value; indexing is an implementation detail."
        },
        {
          "id": "o2",
          "text": "Keep it as a developer story and omit acceptance criteria",
          "isCorrect": false,
          "explanation": "User stories should follow INVEST criteria."
        },
        {
          "id": "o3",
          "text": "Replace it with a database schema dump",
          "isCorrect": false,
          "explanation": "Schema dumps are not user stories."
        }
      ]
    },
    {
      "id": "req-3",
      "scenario": "Behavior-Driven Development (BDD) acceptance criteria follow the Given-When-Then structure.",
      "question": "What is the role of the 'When' step in a BDD scenario?",
      "options": [
        {
          "id": "o1",
          "text": "It specifies the user action or event being triggered",
          "isCorrect": true,
          "explanation": "Correct! Given = context, When = action/event, Then = expected observable outcome."
        },
        {
          "id": "o2",
          "text": "It sets up the initial database fixtures",
          "isCorrect": false,
          "explanation": "Preconditions are handled in the Given step."
        },
        {
          "id": "o3",
          "text": "It defines the database connection string",
          "isCorrect": false,
          "explanation": "BDD specifications are independent of infrastructure details."
        }
      ]
    },
    {
      "id": "req-4",
      "scenario": "Which of the following is classified as a Non-Functional Requirement (NFR) under ISO/IEC 25010?",
      "question": "Select the architectural quality attribute:",
      "options": [
        {
          "id": "o1",
          "text": "Data encryption at rest using AES-256 and compliance with GDPR right-to-be-forgotten",
          "isCorrect": true,
          "explanation": "Correct! Security, privacy, and performance are primary NFRs."
        },
        {
          "id": "o2",
          "text": "Displaying the user's name on the profile page",
          "isCorrect": false,
          "explanation": "Displaying user info is a functional requirement."
        },
        {
          "id": "o3",
          "text": "Adding a discount coupon to cart",
          "isCorrect": false,
          "explanation": "Coupons are functional business rules."
        }
      ]
    }
  ],
  "system-modeling-uml": [
    {
      "id": "uml-1",
      "scenario": "In an ANSI flowchart modeling authentication, the system verifies if a JWT token is expired.",
      "question": "Which flowchart shape must be used for this step?",
      "options": [
        {
          "id": "o1",
          "text": "Diamond (Decision / Branching)",
          "isCorrect": true,
          "explanation": "Correct! A diamond evaluates a condition with two or more outgoing paths."
        },
        {
          "id": "o2",
          "text": "Rectangle (Process)",
          "isCorrect": false,
          "explanation": "Rectangles indicate sequential computation."
        },
        {
          "id": "o3",
          "text": "Parallelogram (Input / Output)",
          "isCorrect": false,
          "explanation": "Parallelograms represent data I/O."
        }
      ]
    },
    {
      "id": "uml-2",
      "scenario": "An engineer needs to model the exact sequence of asynchronous calls, callbacks, and timeouts between 4 microservices.",
      "question": "Which diagram provides the best visual representation of chronological message flows?",
      "options": [
        {
          "id": "o1",
          "text": "UML Sequence Diagram",
          "isCorrect": true,
          "explanation": "Correct! Sequence diagrams explicitly map lifelines, synchronous calls, and async returns over time."
        },
        {
          "id": "o2",
          "text": "Class Diagram",
          "isCorrect": false,
          "explanation": "Class diagrams represent static class hierarchies."
        },
        {
          "id": "o3",
          "text": "Entity-Relationship Diagram (ERD)",
          "isCorrect": false,
          "explanation": "ERDs model database relationships."
        }
      ]
    },
    {
      "id": "uml-3",
      "scenario": "An engineering team is adopting Architecture Decision Records (ADRs).",
      "question": "Why should ADRs be stored alongside code in version control?",
      "options": [
        {
          "id": "o1",
          "text": "To preserve architectural history, trade-offs, and decision context through standard Git reviews",
          "isCorrect": true,
          "explanation": "Correct! Keeping ADRs in repo ensures decisions are transparent, searchable, and versioned with code."
        },
        {
          "id": "o2",
          "text": "Because ADRs are compiled into web server binaries",
          "isCorrect": false,
          "explanation": "ADRs are documentation, not executable binaries."
        },
        {
          "id": "o3",
          "text": "To prevent junior developers from modifying files",
          "isCorrect": false,
          "explanation": "ADRs inform the team; branch rules enforce permissions."
        }
      ]
    },
    {
      "id": "uml-4",
      "scenario": "In the C4 architecture model, what does Level 2 (Container) represent?",
      "question": "Deployable applications, services, databases, and microservices that make up the system",
      "options": [
        {
          "id": "o1",
          "text": "Only Docker containers running on Linux",
          "isCorrect": true,
          "explanation": "C4 containers include SPAs, APIs, databases, not just Docker."
        },
        {
          "id": "o2",
          "text": "Internal class structures and method signatures",
          "isCorrect": false,
          "explanation": "Class details are Level 4 (Code)."
        }
      ]
    }
  ],
  "architecture-styles": [
    {
      "id": "arch-1",
      "scenario": "A startup with 4 engineers is building a new marketplace. An engineer proposes creating 20 microservices on Kubernetes.",
      "question": "What is the primary risk of this approach?",
      "options": [
        {
          "id": "o1",
          "text": "Immense operational overhead, network latency, distributed data consistency issues, and slow feature velocity",
          "isCorrect": true,
          "explanation": "Correct! Premature microservices introduce distributed complexity before team size or scale justifies it."
        },
        {
          "id": "o2",
          "text": "Kubernetes does not support microservices",
          "isCorrect": false,
          "explanation": "Kubernetes is built for microservices."
        },
        {
          "id": "o3",
          "text": "Code cannot be shared between services",
          "isCorrect": false,
          "explanation": "Shared libraries exist, though operational complexity is the true risk."
        }
      ]
    },
    {
      "id": "arch-2",
      "scenario": "What architectural pattern is recommended as the default starting architecture for modern web applications?",
      "question": "Modular Monolith with strict bounded contexts",
      "options": [
        {
          "id": "o1",
          "text": "Distributed monolith sharing one database",
          "isCorrect": true,
          "explanation": "A distributed monolith is an anti-pattern."
        },
        {
          "id": "o2",
          "text": "Serverless functions with no shared contracts",
          "isCorrect": false,
          "explanation": "Unstructured serverless functions lead to contract drift."
        }
      ]
    },
    {
      "id": "arch-3",
      "scenario": "Conway's Law states that organizations design systems that mirror their communication structures.",
      "question": "How should an organization structure its teams to deliver independent microservices effectively?",
      "options": [
        {
          "id": "o1",
          "text": "Cross-functional, stream-aligned teams with full ownership of a single bounded domain",
          "isCorrect": true,
          "explanation": "Correct! Team Topologies recommends stream-aligned teams aligned to business capabilities."
        },
        {
          "id": "o2",
          "text": "Separating all frontend developers, backend developers, and DBAs into isolated silos",
          "isCorrect": false,
          "explanation": "Silos force cross-team dependencies and slow down delivery."
        },
        {
          "id": "o3",
          "text": "Assigning 100 engineers to a single shared pull request",
          "isCorrect": false,
          "explanation": "This causes merge conflicts and delivery paralysis."
        }
      ]
    },
    {
      "id": "arch-4",
      "scenario": "What is the Strangler Fig architectural pattern?",
      "question": "Gradually replacing legacy monolithic functionality with new microservices behind an API gateway",
      "options": [
        {
          "id": "o1",
          "text": "Shutting down the production monolith for 6 months for a total rewrite",
          "isCorrect": true,
          "explanation": "Big-bang rewrites are notorious for catastrophic failures."
        },
        {
          "id": "o2",
          "text": "Deploying microservices without any API gateway",
          "isCorrect": false,
          "explanation": "Strangler Fig relies on an intercepting facade/gateway."
        }
      ]
    }
  ],
  "distributed-systems": [
    {
      "id": "dist-1",
      "scenario": "A network partition splits an active-active database between East and West datacenters.",
      "question": "According to the CAP Theorem, if the system prioritizes Availability (A), what must happen?",
      "options": [
        {
          "id": "o1",
          "text": "Both nodes continue accepting writes, resulting in eventual consistency and possible write conflicts",
          "isCorrect": true,
          "explanation": "Correct! AP systems accept writes locally and reconcile later (e.g. Cassandra / DynamoDB)."
        },
        {
          "id": "o2",
          "text": "All nodes immediately shut down to prevent data divergence",
          "isCorrect": false,
          "explanation": "Shutting down chooses Consistency, not Availability."
        },
        {
          "id": "o3",
          "text": "The network partition is automatically resolved by the database engine",
          "isCorrect": false,
          "explanation": "Physical network cuts cannot be resolved by software."
        }
      ]
    },
    {
      "id": "dist-2",
      "scenario": "The PACELC theorem extends the CAP theorem to normal operation without partitions.",
      "question": "What trade-off does PACELC identify when there is NO network partition (Else)?",
      "options": [
        {
          "id": "o1",
          "text": "Latency (L) vs Consistency (C)",
          "isCorrect": true,
          "explanation": "Correct! In normal state, systems must trade between fast responses (low latency) or waiting for synchronous multi-node replication (strong consistency)."
        },
        {
          "id": "o2",
          "text": "Cost vs Availability",
          "isCorrect": false,
          "explanation": "PACELC evaluates Partition, Availability, Consistency, Else, Latency, Consistency."
        },
        {
          "id": "o3",
          "text": "Memory vs Disk Space",
          "isCorrect": false,
          "explanation": "PACELC is a distributed replication theorem."
        }
      ]
    },
    {
      "id": "dist-3",
      "scenario": "Which distributed consensus algorithm is widely used in modern cloud infrastructure like etcd and Kubernetes?",
      "question": "Raft consensus protocol",
      "options": [
        {
          "id": "o1",
          "text": "MD5 hashing",
          "isCorrect": true,
          "explanation": "MD5 is a broken cryptographic hash algorithm."
        },
        {
          "id": "o2",
          "text": "Round-robin load balancing",
          "isCorrect": false,
          "explanation": "Round robin is traffic routing, not state consensus."
        }
      ]
    },
    {
      "id": "dist-4",
      "scenario": "An engineer assumes that network calls between microservices will always succeed in less than 5ms with zero dropped packets.",
      "question": "Which of the 8 Fallacies of Distributed Computing is this engineer falling victim to?",
      "options": [
        {
          "id": "o1",
          "text": "The network is reliable, and latency is zero",
          "isCorrect": true,
          "explanation": "Correct! Networks are inherently unreliable and possess non-zero, variable latency."
        },
        {
          "id": "o2",
          "text": "Bandwidth is infinite",
          "isCorrect": false,
          "explanation": "Bandwidth is a separate fallacy."
        },
        {
          "id": "o3",
          "text": "Topology does not change",
          "isCorrect": false,
          "explanation": "Topology changes over time."
        }
      ]
    }
  ],
  "api-design-contracts": [
    {
      "id": "api-1",
      "scenario": "A client application submits an order payment via POST /api/v1/orders. The network disconnects before the client receives the HTTP 200 response.",
      "question": "What header should the client send to safely retry without creating a duplicate charge?",
      "options": [
        {
          "id": "o1",
          "text": "Idempotency-Key: <unique-uuid>",
          "isCorrect": true,
          "explanation": "Correct! An idempotency key allows the server to detect duplicate retries and return the original cached response."
        },
        {
          "id": "o2",
          "text": "Cache-Control: no-cache",
          "isCorrect": false,
          "explanation": "Cache-Control controls browser HTTP caching, not transaction safety."
        },
        {
          "id": "o3",
          "text": "Accept-Encoding: gzip",
          "isCorrect": false,
          "explanation": "Accept-Encoding handles compression."
        }
      ]
    },
    {
      "id": "api-2",
      "scenario": "An API endpoint returns HTTP 200 OK with the response body: { status: 'error', message: 'User not authorized' }.",
      "question": "Why is this considered bad RESTful API design?",
      "options": [
        {
          "id": "o1",
          "text": "It abuses HTTP 200 for failures, breaking client HTTP status handlers and monitoring alarms",
          "isCorrect": true,
          "explanation": "Correct! Errors should use standard HTTP status codes (e.g. 401 Unauthorized or 403 Forbidden)."
        },
        {
          "id": "o2",
          "text": "JSON should never contain an error message",
          "isCorrect": false,
          "explanation": "Error envelopes should provide structured details."
        },
        {
          "id": "o3",
          "text": "REST requires XML responses only",
          "isCorrect": false,
          "explanation": "REST is format-agnostic and commonly uses JSON."
        }
      ]
    },
    {
      "id": "api-3",
      "scenario": "When should an engineering team choose gRPC over REST/JSON for inter-service communication?",
      "question": "When high-throughput, low-latency microservice RPC is required with strongly typed Protocol Buffers and HTTP/2 multiplexing",
      "options": [
        {
          "id": "o1",
          "text": "When building public web APIs for non-technical browser clients",
          "isCorrect": true,
          "explanation": "REST/OpenAPI is typically preferred for public developer ergonomics."
        },
        {
          "id": "o2",
          "text": "When server CPU is too fast",
          "isCorrect": false,
          "explanation": "gRPC reduces CPU and network serialization costs."
        }
      ]
    },
    {
      "id": "api-4",
      "scenario": "A high-growth social media app needs to paginate millions of posts. Offset pagination (LIMIT 20 OFFSET 500000) causes database timeouts and duplicate posts.",
      "question": "What pagination technique solves this issue?",
      "options": [
        {
          "id": "o1",
          "text": "Cursor-based pagination (e.g. WHERE created_at < cursor LIMIT 20)",
          "isCorrect": true,
          "explanation": "Correct! Cursor pagination uses index seeks and remains fast and deterministic regardless of dataset depth."
        },
        {
          "id": "o2",
          "text": "Loading all 10 million rows into frontend memory at once",
          "isCorrect": false,
          "explanation": "This crashes both server and client memory."
        },
        {
          "id": "o3",
          "text": "Randomizing row orders on every request",
          "isCorrect": false,
          "explanation": "Random ordering causes severe query degradation."
        }
      ]
    }
  ],
  "event-driven-messaging": [
    {
      "id": "event-1",
      "scenario": "An e-commerce order service writes a new order to PostgreSQL and publishes an event to Apache Kafka. Under high load, the database write succeeds but the Kafka publish fails.",
      "question": "What architectural pattern prevents this dual-write inconsistency?",
      "options": [
        {
          "id": "o1",
          "text": "Transactional Outbox pattern with Change Data Capture (Debezium)",
          "isCorrect": true,
          "explanation": "Correct! Writing events to an Outbox table in the same DB transaction guarantees atomic persistence before publishing to Kafka."
        },
        {
          "id": "o2",
          "text": "Distributed 2-Phase Commit (2PC) across Kafka and PostgreSQL",
          "isCorrect": false,
          "explanation": "2PC is blocking, fragile, and not natively supported by Kafka."
        },
        {
          "id": "o3",
          "text": "Ignoring Kafka failures and trusting logs",
          "isCorrect": false,
          "explanation": "This causes permanent message loss."
        }
      ]
    },
    {
      "id": "event-2",
      "scenario": "In an event-driven architecture, a message broker delivers the same event twice due to network retry.",
      "question": "What property must the consumer possess to handle duplicate delivery safely?",
      "options": [
        {
          "id": "o1",
          "text": "Idempotence (processing duplicate messages produces the same final state)",
          "isCorrect": true,
          "explanation": "Correct! Message brokers generally provide at-least-once delivery; consumers must be idempotent."
        },
        {
          "id": "o2",
          "text": "Strict synchronous single-threading",
          "isCorrect": false,
          "explanation": "Single threading does not prevent duplicate side-effects."
        },
        {
          "id": "o3",
          "text": "Auto-deleting incoming messages without reading",
          "isCorrect": false,
          "explanation": "This drops valid data."
        }
      ]
    },
    {
      "id": "event-3",
      "scenario": "A food delivery order spans 4 microservices: Payment, Restaurant, Driver, and Notification. A driver cannot be found.",
      "question": "How does the Saga pattern handle this distributed failure?",
      "options": [
        {
          "id": "o1",
          "text": "Executes compensating transactions (e.g. refund payment, cancel restaurant order) in reverse order",
          "isCorrect": true,
          "explanation": "Correct! Sagas maintain eventual consistency through forward actions and reverse compensating transactions."
        },
        {
          "id": "o2",
          "text": "Freezes all 4 databases until a driver appears",
          "isCorrect": false,
          "explanation": "Distributed locking destroys availability."
        },
        {
          "id": "o3",
          "text": "Deletes the customer account immediately",
          "isCorrect": false,
          "explanation": "Account deletion is not a recovery mechanism."
        }
      ]
    },
    {
      "id": "event-4",
      "scenario": "What is the primary role of a Dead-Letter Queue (DLQ) in an event-driven message broker?",
      "question": "To isolate malformed 'poison pill' messages that repeatedly fail processing without halting the entire consumer queue",
      "options": [
        {
          "id": "o1",
          "text": "To speed up message delivery by 10x",
          "isCorrect": true,
          "explanation": "DLQs handle failed messages, not routing acceleration."
        },
        {
          "id": "o2",
          "text": "To store user passwords permanently",
          "isCorrect": false,
          "explanation": "DLQs should never store plain text passwords."
        }
      ]
    }
  ],
  "database-engineering": [
    {
      "id": "db-1",
      "scenario": "A production PostgreSQL database with 100 million rows experiences 100% CPU usage during queries on WHERE user_id = ? AND status = ?.",
      "question": "What is the most effective database optimization?",
      "options": [
        {
          "id": "o1",
          "text": "Create a composite B-Tree index on (user_id, status)",
          "isCorrect": true,
          "explanation": "Correct! A composite index allows direct index seeks rather than full table sequential scans."
        },
        {
          "id": "o2",
          "text": "Drop all database constraints",
          "isCorrect": false,
          "explanation": "Dropping constraints destroys data integrity without fixing slow queries."
        },
        {
          "id": "o3",
          "text": "Restart the server every 10 minutes",
          "isCorrect": false,
          "explanation": "Restarts cause outages and do not fix missing indexes."
        }
      ]
    },
    {
      "id": "db-2",
      "scenario": "You need to rename a column in a 50-million row database table on a 24/7 high-traffic production system.",
      "question": "How do you achieve this migration with ZERO downtime?",
      "options": [
        {
          "id": "o1",
          "text": "Expand and Contract pattern: Add new column -> deploy dual-write code -> backfill data -> switch reads -> drop old column",
          "isCorrect": true,
          "explanation": "Correct! The Expand and Contract (Parallel Run) migration pattern ensures zero-downtime schema evolution."
        },
        {
          "id": "o2",
          "text": "Run ALTER TABLE RENAME COLUMN directly during peak hours",
          "isCorrect": false,
          "explanation": "This locks the table and immediately breaks running application queries."
        },
        {
          "id": "o3",
          "text": "Delete the table and re-create it",
          "isCorrect": false,
          "explanation": "Deleting the table causes catastrophic data loss."
        }
      ]
    },
    {
      "id": "db-3",
      "scenario": "An ORM executes 1 query to fetch 100 authors, and then executes 100 separate queries to fetch the books for each author.",
      "question": "What well-known ORM performance anti-pattern is occurring here?",
      "options": [
        {
          "id": "o1",
          "text": "The N+1 Query Problem",
          "isCorrect": true,
          "explanation": "Correct! N+1 occurs when associations are lazily fetched in a loop instead of eager loading with a JOIN or WHERE IN."
        },
        {
          "id": "o2",
          "text": "Deadlock cascade",
          "isCorrect": false,
          "explanation": "Deadlocks occur from concurrent competing transaction locks."
        },
        {
          "id": "o3",
          "text": "Database normalization failure",
          "isCorrect": false,
          "explanation": "N+1 is an application data-access pattern flaw."
        }
      ]
    },
    {
      "id": "db-4",
      "scenario": "When should a team select a NoSQL Document Store (e.g. MongoDB) over a Relational DB (PostgreSQL)?",
      "question": "When documents have polymorphic, rapidly evolving schemas and reads map naturally to single-document lookups",
      "options": [
        {
          "id": "o1",
          "text": "When complex multi-table ACID transactions and financial ledgers are required",
          "isCorrect": true,
          "explanation": "Relational ACID databases are best suited for financial transactions."
        },
        {
          "id": "o2",
          "text": "Because SQL is obsolete",
          "isCorrect": false,
          "explanation": "SQL remains the dominant standard for transactional data."
        }
      ]
    }
  ],
  "solid-principles": [
    {
      "id": "solid-1",
      "scenario": "A class 'Invoice' contains methods for calculating totals, printing PDFs, and sending email notifications to clients.",
      "question": "Which SOLID principle does this class directly violate?",
      "options": [
        {
          "id": "o1",
          "text": "Single Responsibility Principle (SRP)",
          "isCorrect": true,
          "explanation": "Correct! SRP states that a class should have only one reason to change. Invoice should not mix calculation, rendering, and networking."
        },
        {
          "id": "o2",
          "text": "Liskov Substitution Principle (LSP)",
          "isCorrect": false,
          "explanation": "LSP concerns inheritance and subtype behavior."
        },
        {
          "id": "o3",
          "text": "Open/Closed Principle only",
          "isCorrect": false,
          "explanation": "SRP is the primary violation here."
        }
      ]
    },
    {
      "id": "solid-2",
      "scenario": "A developer writes a DiscountCalculator with a large switch statement: if (type == 'VIP') ... else if (type == 'STUDENT') ...",
      "question": "Which principle recommends replacing this switch statement with polymorphic strategy objects?",
      "options": [
        {
          "id": "o1",
          "text": "Open/Closed Principle (OCP)",
          "isCorrect": true,
          "explanation": "Correct! OCP states code should be open for extension (adding new discount classes) but closed for modification (not editing existing calculator code)."
        },
        {
          "id": "o2",
          "text": "Interface Segregation Principle",
          "isCorrect": false,
          "explanation": "ISP addresses fat interfaces."
        },
        {
          "id": "o3",
          "text": "Law of Demeter",
          "isCorrect": false,
          "explanation": "The Law of Demeter governs method chaining."
        }
      ]
    },
    {
      "id": "solid-3",
      "scenario": "A class 'Square' extends 'Rectangle'. When the setWidth() method is called on Square, it silently alters the height to maintain square proportions, breaking code expecting rectangle behavior.",
      "question": "Which principle is being violated?",
      "options": [
        {
          "id": "o1",
          "text": "Liskov Substitution Principle (LSP)",
          "isCorrect": true,
          "explanation": "Correct! Subtypes must be substitutable for their base types without altering expected invariants."
        },
        {
          "id": "o2",
          "text": "Dependency Inversion Principle",
          "isCorrect": false,
          "explanation": "DIP concerns depending on abstractions."
        },
        {
          "id": "o3",
          "text": "Single Responsibility Principle",
          "isCorrect": false,
          "explanation": "Square/Rectangle is the canonical LSP violation."
        }
      ]
    },
    {
      "id": "solid-4",
      "scenario": "In Dependency Inversion Principle (DIP), high-level business logic modules should depend on what?",
      "question": "Abstractions (interfaces / ports), not concrete infrastructure implementations",
      "options": [
        {
          "id": "o1",
          "text": "Low-level database connection strings directly",
          "isCorrect": true,
          "explanation": "Direct coupling to low-level details violates DIP."
        },
        {
          "id": "o2",
          "text": "Global mutable variables",
          "isCorrect": false,
          "explanation": "Global mutable state is an anti-pattern."
        }
      ]
    }
  ],
  "design-patterns-gof": [
    {
      "id": "gof-1",
      "scenario": "An application needs to support multiple payment processors (Stripe, PayPal, Adyen) and switch between them dynamically at runtime without modifying the checkout class.",
      "question": "Which Gang of Four (GoF) behavioral pattern should be applied?",
      "options": [
        {
          "id": "o1",
          "text": "Strategy Pattern",
          "isCorrect": true,
          "explanation": "Correct! Strategy encapsulates interchangeable algorithms behind a common interface."
        },
        {
          "id": "o2",
          "text": "Singleton Pattern",
          "isCorrect": false,
          "explanation": "Singleton restricts instantiation to one instance."
        },
        {
          "id": "o3",
          "text": "Composite Pattern",
          "isCorrect": false,
          "explanation": "Composite treats tree structures uniformly."
        }
      ]
    },
    {
      "id": "gof-2",
      "scenario": "You are integrating a legacy third-party weather API that returns XML with incompatible method names into your modern JSON-based interface.",
      "question": "Which structural pattern bridges this interface incompatibility?",
      "options": [
        {
          "id": "o1",
          "text": "Adapter Pattern",
          "isCorrect": true,
          "explanation": "Correct! Adapter wraps an incompatible interface to match the target interface expected by the client."
        },
        {
          "id": "o2",
          "text": "Decorator Pattern",
          "isCorrect": false,
          "explanation": "Decorator dynamically attaches additional responsibilities."
        },
        {
          "id": "o3",
          "text": "Template Method Pattern",
          "isCorrect": false,
          "explanation": "Template Method defines the skeleton of an algorithm in a superclass."
        }
      ]
    },
    {
      "id": "gof-3",
      "scenario": "In an event notification system, multiple UI panels need to automatically update whenever the underlying user account data changes.",
      "question": "Which pattern decouples the subject from its dependent views?",
      "options": [
        {
          "id": "o1",
          "text": "Observer Pattern",
          "isCorrect": true,
          "explanation": "Correct! Observer defines a one-to-many dependency so when the subject changes, all observers are notified automatically."
        },
        {
          "id": "o2",
          "text": "Factory Method Pattern",
          "isCorrect": false,
          "explanation": "Factory Method handles object creation."
        },
        {
          "id": "o3",
          "text": "Flyweight Pattern",
          "isCorrect": false,
          "explanation": "Flyweight minimizes memory usage via sharing."
        }
      ]
    },
    {
      "id": "gof-4",
      "scenario": "Why is the Singleton pattern frequently criticized and labeled an architectural anti-pattern when overused?",
      "question": "It introduces global mutable state, tight coupling, and makes unit testing difficult by hindering mock injection",
      "options": [
        {
          "id": "o1",
          "text": "It consumes too much hard disk space",
          "isCorrect": true,
          "explanation": "Singletons have no special disk footprint."
        },
        {
          "id": "o2",
          "text": "It is not compatible with object-oriented programming",
          "isCorrect": false,
          "explanation": "Singleton is an OOP design pattern."
        }
      ]
    }
  ],
  "clean-code-refactoring": [
    {
      "id": "clean-1",
      "scenario": "A function calculatePayroll() is 350 lines long with 6 nested if-statements and 12 temporary variables.",
      "question": "Which refactoring technique is the primary remedy for this code smell?",
      "options": [
        {
          "id": "o1",
          "text": "Extract Function (decomposing into cohesive, well-named helper functions)",
          "isCorrect": true,
          "explanation": "Correct! Extract Function reduces cyclomatic complexity and gives each distinct sub-step a clear name."
        },
        {
          "id": "o2",
          "text": "Adding more comments to explain the complex nesting",
          "isCorrect": false,
          "explanation": "Comments do not fix overly complex code."
        },
        {
          "id": "o3",
          "text": "Copy-pasting the function into a second file",
          "isCorrect": false,
          "explanation": "Duplication creates technical debt."
        }
      ]
    },
    {
      "id": "clean-2",
      "scenario": "What is the Boy Scout Rule in professional software engineering?",
      "question": "Always leave the code cleaner than you found it",
      "options": [
        {
          "id": "o1",
          "text": "Only refactor code on weekends",
          "isCorrect": true,
          "explanation": "Refactoring is part of normal development."
        },
        {
          "id": "o2",
          "text": "Never touch legacy code under any circumstances",
          "isCorrect": false,
          "explanation": "Fear of legacy code breeds stagnation."
        }
      ]
    },
    {
      "id": "clean-3",
      "scenario": "A function accepts 7 primitive parameters: (street, city, state, zip, country, unit, building).",
      "question": "Which refactoring pattern eliminates this Primitive Obsession smell?",
      "options": [
        {
          "id": "o1",
          "text": "Introduce Parameter Object (encapsulating into an Address value object)",
          "isCorrect": true,
          "explanation": "Correct! Parameter objects group related domain primitives into cohesive value objects."
        },
        {
          "id": "o2",
          "text": "Converting all parameters into an untyped any array",
          "isCorrect": false,
          "explanation": "Untyped arrays eliminate type safety."
        },
        {
          "id": "o3",
          "text": "Passing parameters via environment variables",
          "isCorrect": false,
          "explanation": "Environment variables are for configuration."
        }
      ]
    },
    {
      "id": "clean-4",
      "scenario": "When is it safe to perform significant architectural refactoring on a production service?",
      "question": "When a comprehensive suite of passing automated unit and integration tests protects against regression",
      "options": [
        {
          "id": "o1",
          "text": "Right before 5 PM on a Friday without tests",
          "isCorrect": true,
          "explanation": "Deploying untested code on Friday causes outages."
        },
        {
          "id": "o2",
          "text": "Only after deleting the git history",
          "isCorrect": false,
          "explanation": "Git history is vital."
        }
      ]
    }
  ],
  "project-structure": [
    {
      "id": "proj-1",
      "scenario": "In Clean Architecture / Hexagonal Architecture (Ports and Adapters), what is the Dependency Rule?",
      "question": "Source code dependencies must point strictly inward toward high-level business logic (Entities and Use Cases)",
      "options": [
        {
          "id": "o1",
          "text": "Domain entities must import Express and Mongoose",
          "isCorrect": true,
          "explanation": "Entities must have zero external framework dependencies."
        },
        {
          "id": "o2",
          "text": "Dependencies can point in any direction randomly",
          "isCorrect": false,
          "explanation": "Bidirectional dependencies create coupling."
        }
      ]
    },
    {
      "id": "proj-2",
      "scenario": "In Hexagonal Architecture, what is the role of a 'Port'?",
      "question": "An interface defined by the application layer that specifies required infrastructure operations (e.g. IUserRepository)",
      "options": [
        {
          "id": "o1",
          "text": "A physical TCP port number on the server",
          "isCorrect": true,
          "explanation": "Ports in architecture are interfaces, not network sockets."
        },
        {
          "id": "o2",
          "text": "A database connection string",
          "isCorrect": false,
          "explanation": "Connection strings belong in configuration."
        }
      ]
    },
    {
      "id": "proj-3",
      "scenario": "An engineer puts SQL queries and database connection code directly inside a React frontend component.",
      "question": "Which architectural boundary is violated?",
      "options": [
        {
          "id": "o1",
          "text": "Separation of Concerns and Presentation/Infrastructure boundary",
          "isCorrect": true,
          "explanation": "Correct! Presentation should never directly execute database queries or leak database credentials to clients."
        },
        {
          "id": "o2",
          "text": "Open/Closed Principle only",
          "isCorrect": false,
          "explanation": "OCP is a class design principle."
        },
        {
          "id": "o3",
          "text": "Liskov Substitution Principle",
          "isCorrect": false,
          "explanation": "LSP is inheritance."
        }
      ]
    },
    {
      "id": "proj-4",
      "scenario": "What is the primary operational advantage of organizing code by Cohesive Feature (Vertical Slice) rather than Technical Layer (Horizontal Slice)?",
      "question": "Feature slices keep related domain logic, routes, and tests together, minimizing cross-folder hopping and coupling",
      "options": [
        {
          "id": "o1",
          "text": "Vertical slices make compilation slower",
          "isCorrect": true,
          "explanation": "Compilation is not inherently slower."
        },
        {
          "id": "o2",
          "text": "It requires 3 separate databases per file",
          "isCorrect": false,
          "explanation": "Database count is independent of folder structure."
        }
      ]
    }
  ],
  "secure-by-design": [
    {
      "id": "sec-1",
      "scenario": "Under NIST SP 800-218 (Secure Software Development Framework / SSDF), when should security be integrated into the SDLC?",
      "question": "Continuously across requirements, architecture, coding, CI/CD, and vulnerability disclosure (Shift-Left)",
      "options": [
        {
          "id": "o1",
          "text": "Exclusively as a 30-minute penetration test right before production launch",
          "isCorrect": true,
          "explanation": "Last-minute scans miss fundamental architectural flaws."
        },
        {
          "id": "o2",
          "text": "Only after a major public data breach occurs",
          "isCorrect": false,
          "explanation": "Post-breach fixes are catastrophic and costly."
        }
      ]
    },
    {
      "id": "sec-2",
      "scenario": "CISA's Secure by Design principles strongly urge software manufacturers to adopt what language feature?",
      "question": "Memory-safe languages (e.g. Rust, Go, TypeScript) to eliminate memory safety vulnerabilities (e.g. buffer overflows)",
      "options": [
        {
          "id": "o1",
          "text": "Assembly language for all network sockets",
          "isCorrect": true,
          "explanation": "Assembly is prone to memory corruption."
        },
        {
          "id": "o2",
          "text": "Languages with no compiler type checks",
          "isCorrect": false,
          "explanation": "Type checks prevent bugs."
        }
      ]
    },
    {
      "id": "sec-3",
      "scenario": "What is the Secure by Default principle?",
      "question": "Software is secure out-of-the-box without requiring users to configure complex hardening settings (e.g. MFA enabled by default)",
      "options": [
        {
          "id": "o1",
          "text": "Requiring users to disable passwords to start",
          "isCorrect": true,
          "explanation": "Disabling auth is insecure."
        },
        {
          "id": "o2",
          "text": "Opening all firewall ports on installation",
          "isCorrect": false,
          "explanation": "Open ports increase attack surface."
        }
      ]
    },
    {
      "id": "sec-4",
      "scenario": "What is the primary role of a Vulnerability Disclosure Program (VDP)?",
      "question": "To provide a secure, authorized channel for ethical security researchers to report vulnerabilities before public exploitation",
      "options": [
        {
          "id": "o1",
          "text": "To sell customer data to third parties",
          "isCorrect": true,
          "explanation": "VDPs protect data."
        },
        {
          "id": "o2",
          "text": "To auto-delete security alerts from scanners",
          "isCorrect": false,
          "explanation": "Ignoring alerts causes breaches."
        }
      ]
    }
  ],
  "threat-modeling-stride": [
    {
      "id": "threat-1",
      "scenario": "In the STRIDE threat modeling framework, what does the letter 'S' represent, and what is its standard mitigation?",
      "question": "Spoofing (impersonating identity); mitigated by strong authentication (MFA, signed tokens)",
      "options": [
        {
          "id": "o1",
          "text": "Slowing down (latency); mitigated by caching",
          "isCorrect": true,
          "explanation": "Latency is performance, not STRIDE S."
        },
        {
          "id": "o2",
          "text": "Spamming; mitigated by email unsubscribe",
          "isCorrect": false,
          "explanation": "Spamming is not STRIDE S."
        }
      ]
    },
    {
      "id": "threat-2",
      "scenario": "An attacker alters the price parameter in an HTTP request payload from $100 to $1 before checkout.",
      "question": "Which STRIDE category describes this attack on data integrity?",
      "options": [
        {
          "id": "o1",
          "text": "Tampering",
          "isCorrect": true,
          "explanation": "Correct! Tampering involves unauthorized modification of data in transit or at rest."
        },
        {
          "id": "o2",
          "text": "Repudiation",
          "isCorrect": false,
          "explanation": "Repudiation is denying an action."
        },
        {
          "id": "o3",
          "text": "Information Disclosure",
          "isCorrect": false,
          "explanation": "Information disclosure is data leakage."
        }
      ]
    },
    {
      "id": "threat-3",
      "scenario": "A user performs an unauthorized bank wire transfer and later claims they never clicked the button.",
      "question": "Which security property and STRIDE category addresses proving who performed an action?",
      "options": [
        {
          "id": "o1",
          "text": "Non-Repudiation (Repudiation in STRIDE); mitigated by immutable audit logs and digital signatures",
          "isCorrect": true,
          "explanation": "Correct! Non-repudiation ensures actions can be definitively attributed to an identity with cryptographically verifiable audit trails."
        },
        {
          "id": "o2",
          "text": "Denial of Service",
          "isCorrect": false,
          "explanation": "DoS is availability."
        },
        {
          "id": "o3",
          "text": "Elevation of Privilege",
          "isCorrect": false,
          "explanation": "EoP is authorization escalation."
        }
      ]
    },
    {
      "id": "threat-4",
      "scenario": "In threat modeling Data Flow Diagrams (DFDs), what is a 'Trust Boundary'?",
      "question": "A line where data passes between entities with different levels of privilege or trust (e.g. Internet to API Gateway)",
      "options": [
        {
          "id": "o1",
          "text": "A database table primary key",
          "isCorrect": true,
          "explanation": "Keys are DB constraints."
        },
        {
          "id": "o2",
          "text": "A CSS border around a form",
          "isCorrect": false,
          "explanation": "CSS is presentation."
        }
      ]
    }
  ],
  "authn-authz-identity": [
    {
      "id": "auth-1",
      "scenario": "What is the crucial security distinction between Authentication (AuthN) and Authorization (AuthZ)?",
      "question": "AuthN verifies WHO a user is; AuthZ verifies WHAT they are allowed to do",
      "options": [
        {
          "id": "o1",
          "text": "AuthN is for databases; AuthZ is for frontends",
          "isCorrect": true,
          "explanation": "Both apply across the stack."
        },
        {
          "id": "o2",
          "text": "There is no difference; they are interchangeable words",
          "isCorrect": false,
          "explanation": "They are distinct security disciplines."
        }
      ]
    },
    {
      "id": "auth-2",
      "scenario": "Why is Proof Key for Code Exchange (PKCE) mandatory for OAuth 2.0 in Single-Page Apps (SPAs) and Mobile Apps?",
      "question": "It prevents authorization code interception attacks in public clients that cannot store a client secret securely",
      "options": [
        {
          "id": "o1",
          "text": "It speeds up browser rendering by 50%",
          "isCorrect": true,
          "explanation": "PKCE is a security exchange."
        },
        {
          "id": "o2",
          "text": "It automatically encrypts user passwords with SHA-1",
          "isCorrect": false,
          "explanation": "SHA-1 is deprecated and unsuited for passwords."
        }
      ]
    },
    {
      "id": "auth-3",
      "scenario": "An attacker changes the URL from /api/documents/100 to /api/documents/101 and views another tenant's confidential document.",
      "question": "What vulnerability does this demonstrate?",
      "options": [
        {
          "id": "o1",
          "text": "Broken Object Level Authorization (BOLA) / Insecure Direct Object Reference (IDOR)",
          "isCorrect": true,
          "explanation": "Correct! BOLA/IDOR occurs when the server fails to verify if the authenticated user owns or has permission to access the requested object ID."
        },
        {
          "id": "o2",
          "text": "SQL Injection",
          "isCorrect": false,
          "explanation": "SQLi attacks DB queries."
        },
        {
          "id": "o3",
          "text": "Cross-Site Scripting (XSS)",
          "isCorrect": false,
          "explanation": "XSS executes script in browser."
        }
      ]
    },
    {
      "id": "auth-4",
      "scenario": "Where should sensitive OAuth refresh tokens be stored in single-page browser applications?",
      "question": "In an HttpOnly, Secure, SameSite cookie inaccessible to JavaScript (XSS)",
      "options": [
        {
          "id": "o1",
          "text": "In browser localStorage where any injected script can read it",
          "isCorrect": true,
          "explanation": "localStorage is vulnerable to XSS exfiltration."
        },
        {
          "id": "o2",
          "text": "In the URL query parameter",
          "isCorrect": false,
          "explanation": "URLs leak in browser history and server logs."
        }
      ]
    }
  ],
  "owasp-top-10": [
    {
      "id": "owasp-1",
      "scenario": "An application constructs a database query with: 'SELECT * FROM users WHERE email = '' + userEmail + '''.",
      "question": "What critical vulnerability does this introduce, and what is the absolute fix?",
      "options": [
        {
          "id": "o1",
          "text": "SQL Injection (A03); fix by using parameterized queries / prepared statements 100% of the time",
          "isCorrect": true,
          "explanation": "Correct! Parameterized queries separate SQL code from untrusted data, completely preventing SQLi."
        },
        {
          "id": "o2",
          "text": "Cross-Site Scripting; fix with CSS resets",
          "isCorrect": false,
          "explanation": "XSS is HTML/JS injection."
        },
        {
          "id": "o3",
          "text": "Denial of Service; fix by restarting Postgres",
          "isCorrect": false,
          "explanation": "Postgres restarts do not fix vulnerable queries."
        }
      ]
    },
    {
      "id": "owasp-2",
      "scenario": "A server accepts an image URL from user input and fetches it directly without validation: fetch(userUrl). An attacker passes 'http://169.254.169.254/latest/meta-data/' to steal cloud IAM credentials.",
      "question": "What vulnerability is this?",
      "options": [
        {
          "id": "o1",
          "text": "Server-Side Request Forgery (SSRF) (A10)",
          "isCorrect": true,
          "explanation": "Correct! SSRF tricks the backend server into making requests to internal or metadata network addresses."
        },
        {
          "id": "o2",
          "text": "Buffer Overflow",
          "isCorrect": false,
          "explanation": "Buffer overflow is memory corruption."
        },
        {
          "id": "o3",
          "text": "Cross-Site Request Forgery (CSRF)",
          "isCorrect": false,
          "explanation": "CSRF tricks client browsers."
        }
      ]
    },
    {
      "id": "owasp-3",
      "scenario": "What is the primary role of a strict Content Security Policy (CSP) HTTP header?",
      "question": "Restricts the domains from which scripts, styles, and media can be loaded and executed, mitigating XSS attacks",
      "options": [
        {
          "id": "o1",
          "text": "Compresses HTTP responses using gzip",
          "isCorrect": true,
          "explanation": "Gzip handles compression."
        },
        {
          "id": "o2",
          "text": "Enables dark mode across all browsers",
          "isCorrect": false,
          "explanation": "CSP is a browser security policy."
        }
      ]
    },
    {
      "id": "owasp-4",
      "scenario": "In the OWASP Application Security Verification Standard (ASVS), what is the purpose of Level 2 verification?",
      "question": "Defines verification standards for applications handling sensitive B2B transactions, healthcare, or financial data",
      "options": [
        {
          "id": "o1",
          "text": "Basic automated scanning only",
          "isCorrect": true,
          "explanation": "Level 1 is basic opportunistic."
        },
        {
          "id": "o2",
          "text": "Testing static marketing landing pages with no database",
          "isCorrect": false,
          "explanation": "Static pages need minimal verification."
        }
      ]
    }
  ],
  "data-protection-crypto": [
    {
      "id": "crypto-1",
      "scenario": "Which password hashing algorithm is recommended by modern cryptographic standards for credential storage?",
      "question": "Argon2id or bcrypt (slow, salted, memory-hard)",
      "options": [
        {
          "id": "o1",
          "text": "MD5 or SHA-256 (fast cryptographic hashes)",
          "isCorrect": true,
          "explanation": "MD5 and SHA-256 are fast hashes easily cracked via GPUs."
        },
        {
          "id": "o2",
          "text": "Base64 encoding",
          "isCorrect": false,
          "explanation": "Base64 is encoding, not hashing or encryption."
        }
      ]
    },
    {
      "id": "crypto-2",
      "scenario": "What is Envelope Encryption as implemented in AWS KMS and GCP Cloud KMS?",
      "question": "Encrypting data with a local Data Encryption Key (DEK), and encrypting the DEK with a root Key Encryption Key (KEK)",
      "options": [
        {
          "id": "o1",
          "text": "Putting an encrypted file into a zip archive",
          "isCorrect": true,
          "explanation": "Zip is archive compression."
        },
        {
          "id": "o2",
          "text": "Sending encryption keys via postal mail",
          "isCorrect": false,
          "explanation": "Postal mail is physical."
        }
      ]
    },
    {
      "id": "crypto-3",
      "scenario": "When encrypting data at rest with AES, why should GCM (Galois/Counter Mode) be used instead of ECB (Electronic Codebook)?",
      "question": "GCM provides Authenticated Encryption with Associated Data (AEAD), preventing ciphertext tampering",
      "options": [
        {
          "id": "o1",
          "text": "ECB is too slow for modern CPUs",
          "isCorrect": true,
          "explanation": "ECB is fast but cryptographically broken."
        },
        {
          "id": "o2",
          "text": "GCM does not require an encryption key",
          "isCorrect": false,
          "explanation": "All symmetric algorithms require keys."
        }
      ]
    },
    {
      "id": "crypto-4",
      "scenario": "Under GDPR and modern privacy engineering, what rule applies to logging personally identifiable information (PII)?",
      "question": "PII (passwords, credit cards, SSNs, health data) must be redacted or excluded entirely from application logs",
      "options": [
        {
          "id": "o1",
          "text": "All passwords should be printed to console.log in plain text for debugging",
          "isCorrect": true,
          "explanation": "Passwords in logs is a critical vulnerability."
        },
        {
          "id": "o2",
          "text": "PII should be emailed to all employees weekly",
          "isCorrect": false,
          "explanation": "Mailing PII violates privacy laws."
        }
      ]
    }
  ],
  "supply-chain-security": [
    {
      "id": "sbom-1",
      "scenario": "What is a Software Bill of Materials (SBOM)?",
      "question": "A machine-readable inventory of all third-party dependencies, open-source libraries, versions, and licenses in a build artifact",
      "options": [
        {
          "id": "o1",
          "text": "An invoice sent to customers for software licenses",
          "isCorrect": true,
          "explanation": "Invoices are billing."
        },
        {
          "id": "o2",
          "text": "A list of developer salaries",
          "isCorrect": false,
          "explanation": "Salaries are HR."
        }
      ]
    },
    {
      "id": "sbom-2",
      "scenario": "Why is running 'npm install' with floating carets (^1.2.3) in production Dockerfiles dangerous?",
      "question": "A compromised or malicious upstream release can be silently pulled into your build without code review (typosquatting/malware)",
      "options": [
        {
          "id": "o1",
          "text": "It causes the hard drive to format",
          "isCorrect": true,
          "explanation": "It doesn't format drives."
        },
        {
          "id": "o2",
          "text": "Package managers cannot resolve numbers",
          "isCorrect": false,
          "explanation": "Numbers are standard versioning."
        }
      ]
    },
    {
      "id": "sbom-3",
      "scenario": "What was the core attack vector in the infamous SolarWinds software supply chain compromise?",
      "question": "Attackers compromised the build system server to inject a backdoor into signed, verified release binaries",
      "options": [
        {
          "id": "o1",
          "text": "A brute force attack on WordPress admin",
          "isCorrect": true,
          "explanation": "WordPress was not the vector."
        },
        {
          "id": "o2",
          "text": "A phishing email asking for gift cards",
          "isCorrect": false,
          "explanation": "Gift cards was not the vector."
        }
      ]
    },
    {
      "id": "sbom-4",
      "scenario": "What does SLSA (Supply-chain Levels for Software Artifacts) framework verify?",
      "question": "Build provenance: proving that an artifact was generated from a specific source repo by a trusted, tamper-proof CI runner",
      "options": [
        {
          "id": "o1",
          "text": "How fast the developer typed the code",
          "isCorrect": true,
          "explanation": "Typing speed is irrelevant."
        },
        {
          "id": "o2",
          "text": "The color scheme of the terminal",
          "isCorrect": false,
          "explanation": "Terminal color is styling."
        }
      ]
    }
  ],
  "testing-pyramid": [
    {
      "id": "pyr-1",
      "scenario": "In the classic Testing Pyramid (Mike Cohn / Martin Fowler), which layer should have the largest volume of tests?",
      "question": "Unit Tests (fast, isolated, deterministic)",
      "options": [
        {
          "id": "o1",
          "text": "End-to-End (E2E) Browser Tests",
          "isCorrect": true,
          "explanation": "Too many E2E tests creates an ice cream cone anti-pattern."
        },
        {
          "id": "o2",
          "text": "Manual Quality Assurance Tests",
          "isCorrect": false,
          "explanation": "Manual QA is slow and unscalable as sole verification."
        }
      ]
    },
    {
      "id": "pyr-2",
      "scenario": "What is the primary difference between a Test Mock and a Test Fake?",
      "question": "A Mock verifies expected method interactions; a Fake has a working in-memory implementation (e.g. FakeDatabase)",
      "options": [
        {
          "id": "o1",
          "text": "A Fake is for frontend; a Mock is for backend",
          "isCorrect": true,
          "explanation": "Both are used across stack."
        },
        {
          "id": "o2",
          "text": "They are identical synonyms",
          "isCorrect": false,
          "explanation": "They have distinct roles (Gerard Meszaros Test Double terminology)."
        }
      ]
    },
    {
      "id": "pyr-3",
      "scenario": "Why is the 'Ice Cream Cone' test anti-pattern (mostly E2E tests, few unit tests) problematic for engineering teams?",
      "question": "E2E tests are slow, flaky, expensive to maintain, and fail without pinpointing the exact broken function",
      "options": [
        {
          "id": "o1",
          "text": "E2E tests test business logic too thoroughly",
          "isCorrect": true,
          "explanation": "E2E tests have high maintenance overhead."
        },
        {
          "id": "o2",
          "text": "Browsers do not run JavaScript in CI",
          "isCorrect": false,
          "explanation": "Browsers do execute JS."
        }
      ]
    },
    {
      "id": "pyr-4",
      "scenario": "What is Contract Testing (e.g. using Pact) between microservices?",
      "question": "Verifies that service providers and consumers adhere to agreed API schemas and expectations without deploying all services together",
      "options": [
        {
          "id": "o1",
          "text": "A legal agreement signed by lawyers",
          "isCorrect": true,
          "explanation": "Pact is a technical testing tool, not legal."
        },
        {
          "id": "o2",
          "text": "Testing physical network ethernet cables",
          "isCorrect": false,
          "explanation": "Ethernet cables are hardware."
        }
      ]
    }
  ],
  "tdd-bdd": [
    {
      "id": "tdd-1",
      "scenario": "What is the strict sequence of the Test-Driven Development (TDD) cycle?",
      "question": "Red (write failing test) -> Green (write simplest passing code) -> Refactor (clean up design while staying green)",
      "options": [
        {
          "id": "o1",
          "text": "Green -> Red -> Refactor",
          "isCorrect": true,
          "explanation": "Green first is impossible without tests."
        },
        {
          "id": "o2",
          "text": "Write all code -> Deploy to Prod -> Write tests if bugs occur",
          "isCorrect": false,
          "explanation": "Writing code without tests is not TDD."
        }
      ]
    },
    {
      "id": "tdd-2",
      "scenario": "In TDD, why must you verify that the test fails (Red) before writing implementation code?",
      "question": "To confirm the test actually tests what you think and doesn't pass trivially due to a faulty assertion",
      "options": [
        {
          "id": "o1",
          "text": "Because compilers reject green tests",
          "isCorrect": true,
          "explanation": "Compilers do not check test colors."
        },
        {
          "id": "o2",
          "text": "To generate error log entries for monitoring",
          "isCorrect": false,
          "explanation": "Test runs are local development cycles."
        }
      ]
    },
    {
      "id": "tdd-3",
      "scenario": "When in the TDD cycle is it permissible to restructure and clean up code design?",
      "question": "Only during the Refactor step when tests are currently Green",
      "options": [
        {
          "id": "o1",
          "text": "During the Red step while compilation is failing",
          "isCorrect": true,
          "explanation": "Refactoring while Red conflates fixing bugs with changing structure."
        },
        {
          "id": "o2",
          "text": "Never; refactoring is forbidden in TDD",
          "isCorrect": false,
          "explanation": "Refactoring is step 3 of TDD."
        }
      ]
    },
    {
      "id": "tdd-4",
      "scenario": "What is Property-Based Testing (e.g. fast-check, hypothesis)?",
      "question": "Generating hundreds of randomized edge-case inputs to verify that mathematical invariants hold true under all conditions",
      "options": [
        {
          "id": "o1",
          "text": "Testing the CSS color property of a div",
          "isCorrect": true,
          "explanation": "CSS testing is styling."
        },
        {
          "id": "o2",
          "text": "Testing database property ownership",
          "isCorrect": false,
          "explanation": "Real estate properties are non-technical."
        }
      ]
    }
  ],
  "performance-caching": [
    {
      "id": "perf-1",
      "scenario": "In a high-throughput system, why is optimizing for Tail Latency (P99 / P99.9) more important than Average (Mean) latency?",
      "question": "A single slow request degrades user experience for thousands of users making composite multi-query requests",
      "options": [
        {
          "id": "o1",
          "text": "Mean latency is a complex mathematical formula that servers cannot calculate",
          "isCorrect": true,
          "explanation": "Mean is easy to compute but hides outliers."
        },
        {
          "id": "o2",
          "text": "P99 is always zero on Linux",
          "isCorrect": false,
          "explanation": "P99 measures the slowest 1% of requests."
        }
      ]
    },
    {
      "id": "perf-2",
      "scenario": "What is the Cache Stampede (Thundering Herd) problem?",
      "question": "When a hot cache key expires, thousands of concurrent requests simultaneously miss and overwhelm the database",
      "options": [
        {
          "id": "o1",
          "text": "When Redis runs out of disk storage",
          "isCorrect": true,
          "explanation": "Redis is in-memory."
        },
        {
          "id": "o2",
          "text": "When CSS animations run at 120fps",
          "isCorrect": false,
          "explanation": "CSS frames are frontend."
        }
      ]
    },
    {
      "id": "perf-3",
      "scenario": "How does a Mutex Lock (Singleflight) mitigate a Cache Stampede?",
      "question": "Ensures only one request queries the database to rebuild the cache while all other concurrent requests wait for that single result",
      "options": [
        {
          "id": "o1",
          "text": "By turning off the database",
          "isCorrect": true,
          "explanation": "Turning off DB causes downtime."
        },
        {
          "id": "o2",
          "text": "By deleting all cache keys every 5 seconds",
          "isCorrect": false,
          "explanation": "Deleting keys exacerbates stampedes."
        }
      ]
    },
    {
      "id": "perf-4",
      "scenario": "In the Cache-Aside (Lazy Loading) pattern, what happens when an application requests data that is not in the cache (Cache Miss)?",
      "question": "The application reads from the DB, writes the result to the cache with a TTL, and returns the data",
      "options": [
        {
          "id": "o1",
          "text": "The application returns HTTP 500 error",
          "isCorrect": true,
          "explanation": "Cache misses are normal and should not error."
        },
        {
          "id": "o2",
          "text": "The cache automatically deletes the database row",
          "isCorrect": false,
          "explanation": "Cache misses do not delete database records."
        }
      ]
    }
  ],
  "load-stress-testing": [
    {
      "id": "load-1",
      "scenario": "What is the fundamental difference between Load Testing and Stress Testing?",
      "question": "Load tests verify performance under expected traffic; Stress tests push systems past limits to find breaking points",
      "options": [
        {
          "id": "o1",
          "text": "Load testing tests CPU; Stress testing tests RAM",
          "isCorrect": true,
          "explanation": "Both tests exercise all hardware subsystems."
        },
        {
          "id": "o2",
          "text": "There is no difference; they are the same test",
          "isCorrect": false,
          "explanation": "They have distinct testing objectives."
        }
      ]
    },
    {
      "id": "load-2",
      "scenario": "When a web service is pushed beyond its saturation point during a stress test, what is the ideal graceful degradation behavior?",
      "question": "Returning HTTP 429 Too Many Requests or degraded cached data while keeping the core server running and responsive",
      "options": [
        {
          "id": "o1",
          "text": "Kernel panic and total server process crash",
          "isCorrect": true,
          "explanation": "Crashing causes cascading outages."
        },
        {
          "id": "o2",
          "text": "Silently corrupting database transactions",
          "isCorrect": false,
          "explanation": "Data corruption is catastrophic."
        }
      ]
    },
    {
      "id": "load-3",
      "scenario": "What is the primary objective of Chaos Engineering (e.g. Netflix Chaos Monkey)?",
      "question": "Proactively injecting realistic infrastructure faults (killed pods, high latency, dropped packets) to verify resilience mechanisms",
      "options": [
        {
          "id": "o1",
          "text": "To randomly delete production customer tables",
          "isCorrect": true,
          "explanation": "Customer data is never deleted."
        },
        {
          "id": "o2",
          "text": "To make developers anxious during deployments",
          "isCorrect": false,
          "explanation": "It builds operational confidence, not anxiety."
        }
      ]
    },
    {
      "id": "load-4",
      "scenario": "In a k6 load test script, what is a 'Threshold'?",
      "question": "A pass/fail performance criteria (e.g. http_req_duration: ['p(95)<200'] for P95 latency under 200ms)",
      "options": [
        {
          "id": "o1",
          "text": "The maximum memory of the load generator",
          "isCorrect": true,
          "explanation": "Generator memory is hardware."
        },
        {
          "id": "o2",
          "text": "The port number on the load balancer",
          "isCorrect": false,
          "explanation": "Ports are networking."
        }
      ]
    }
  ],
  "git-branching-semver": [
    {
      "id": "git-1",
      "scenario": "What is the core practice of Trunk-Based Development compared to GitFlow?",
      "question": "Developers merge small, frequent commits into the shared main branch daily, using Feature Flags to hide unreleased code",
      "options": [
        {
          "id": "o1",
          "text": "Developers work on isolated feature branches for 6 months before merging",
          "isCorrect": true,
          "explanation": "Long-lived branches cause painful merge conflicts."
        },
        {
          "id": "o2",
          "text": "Developers never use version control",
          "isCorrect": false,
          "explanation": "Git is essential."
        }
      ]
    },
    {
      "id": "git-2",
      "scenario": "How do Feature Flags (Feature Toggles) support continuous delivery in trunk-based development?",
      "question": "They decouple code deployment to production from the release and visibility of the feature to end-users",
      "options": [
        {
          "id": "o1",
          "text": "They speed up Git clone times",
          "isCorrect": true,
          "explanation": "Flags do not affect clone times."
        },
        {
          "id": "o2",
          "text": "They replace the need for unit testing",
          "isCorrect": false,
          "explanation": "Testing remains mandatory."
        }
      ]
    },
    {
      "id": "git-3",
      "scenario": "In Semantic Versioning 2.0 (SemVer: MAJOR.MINOR.PATCH), when MUST the MAJOR version be incremented?",
      "question": "When you make breaking, incompatible API changes",
      "options": [
        {
          "id": "o1",
          "text": "When you add backwards-compatible functionality",
          "isCorrect": true,
          "explanation": "MINOR is for new compatible features."
        },
        {
          "id": "o2",
          "text": "When you make backwards-compatible bug fixes",
          "isCorrect": false,
          "explanation": "PATCH is for fixes."
        }
      ]
    },
    {
      "id": "git-4",
      "scenario": "Why do high-performing teams standardize on Conventional Commits (e.g. feat:, fix:, chore:, refactor:)?",
      "question": "Enables automated changelog generation, automated SemVer release bumps, and clear review history",
      "options": [
        {
          "id": "o1",
          "text": "Because Git rejects commits without colons",
          "isCorrect": true,
          "explanation": "Git accepts any string commit message."
        },
        {
          "id": "o2",
          "text": "To increase the character count of commits",
          "isCorrect": false,
          "explanation": "Brevity is preferred over filler."
        }
      ]
    }
  ],
  "ci-cd-pipelines": [
    {
      "id": "cicd-1",
      "scenario": "What is the primary tenet of the 'Build Once, Promote Everywhere' continuous delivery principle?",
      "question": "Compile the identical immutable binary or container image once in CI, and deploy that same artifact across dev, staging, and prod",
      "options": [
        {
          "id": "o1",
          "text": "Rebuild the Dockerfile from scratch in every environment with different dependencies",
          "isCorrect": true,
          "explanation": "Rebuilding creates non-deterministic environments."
        },
        {
          "id": "o2",
          "text": "Write code directly on the production server",
          "isCorrect": false,
          "explanation": "Editing in prod is dangerous."
        }
      ]
    },
    {
      "id": "cicd-2",
      "scenario": "What is an automated 'Quality Gate' in a CI pipeline?",
      "question": "A mandatory automated check (lint, typecheck, unit tests, SAST security scan) that blocks the PR from merging if it fails",
      "options": [
        {
          "id": "o1",
          "text": "A gate in a physical office building",
          "isCorrect": true,
          "explanation": "Offices are physical."
        },
        {
          "id": "o2",
          "text": "A manual spreadsheet approved by 5 managers",
          "isCorrect": false,
          "explanation": "Manual spreadsheets slow down delivery."
        }
      ]
    },
    {
      "id": "cicd-3",
      "scenario": "Why should cloud infrastructure be declared as Infrastructure as Code (IaC, e.g. Terraform, Pulumi) rather than manual clicks in cloud provider consoles?",
      "question": "Ensures environments are reproducible, auditable, peer-reviewed in Git, and prevents configuration drift",
      "options": [
        {
          "id": "o1",
          "text": "Because cloud provider web consoles are illegal",
          "isCorrect": true,
          "explanation": "Web consoles are legal but error-prone."
        },
        {
          "id": "o2",
          "text": "IaC eliminates all cloud billing costs",
          "isCorrect": false,
          "explanation": "IaC manages resources; providers still bill."
        }
      ]
    },
    {
      "id": "cicd-4",
      "scenario": "What is the recommended maximum duration for a CI pipeline build to prevent developer context switching?",
      "question": "Under 10 minutes",
      "options": [
        {
          "id": "o1",
          "text": "4 hours",
          "isCorrect": true,
          "explanation": "4 hours causes severe context switching."
        },
        {
          "id": "o2",
          "text": "2 days",
          "isCorrect": false,
          "explanation": "2 days halts engineering throughput."
        }
      ]
    }
  ],
  "containers-kubernetes": [
    {
      "id": "k8s-1",
      "scenario": "Why should production Dockerfiles use Multi-Stage builds?",
      "question": "To compile code with full build tools, but copy only the compiled binary into a minimal, secure runtime image (stripping compilers)",
      "options": [
        {
          "id": "o1",
          "text": "To make Docker images larger than 5 GB",
          "isCorrect": true,
          "explanation": "Small images are desired."
        },
        {
          "id": "o2",
          "text": "Because single-stage builds cannot run Linux",
          "isCorrect": false,
          "explanation": "Single stage can run Linux."
        }
      ]
    },
    {
      "id": "k8s-2",
      "scenario": "Why is running a container as the 'root' user in production a major security risk?",
      "question": "If a container escape vulnerability occurs, the attacker gains root privileges on the underlying host Kubernetes node",
      "options": [
        {
          "id": "o1",
          "text": "Root user containers consume 10x more electricity",
          "isCorrect": true,
          "explanation": "Electricity is unrelated."
        },
        {
          "id": "o2",
          "text": "Linux does not allow root users in containers",
          "isCorrect": false,
          "explanation": "Linux defaults to root unless specified."
        }
      ]
    },
    {
      "id": "k8s-3",
      "scenario": "In Kubernetes, what is the difference between a Liveness Probe and a Readiness Probe?",
      "question": "Liveness restarts deadlocked pods; Readiness stops routing traffic to booting or overloaded pods",
      "options": [
        {
          "id": "o1",
          "text": "They are identical probes with two names",
          "isCorrect": true,
          "explanation": "They have distinct failure handlers."
        },
        {
          "id": "o2",
          "text": "Liveness is for frontend; Readiness is for databases",
          "isCorrect": false,
          "explanation": "Both probes apply to all workloads."
        }
      ]
    },
    {
      "id": "k8s-4",
      "scenario": "Why must every Kubernetes Pod deployment define CPU and Memory Requests and Limits?",
      "question": "Prevents a single container memory leak from crashing the entire node (OOMKilled) and noisy-neighbor CPU starvation",
      "options": [
        {
          "id": "o1",
          "text": "Kubernetes rejects any pod without 64 GB RAM",
          "isCorrect": true,
          "explanation": "Resource requests can be small."
        },
        {
          "id": "o2",
          "text": "Memory limits speed up internet connection",
          "isCorrect": false,
          "explanation": "Internet speed is independent."
        }
      ]
    }
  ],
  "deployment-strategies": [
    {
      "id": "dep-1",
      "scenario": "In a Blue/Green deployment, how is traffic switched to the new release?",
      "question": "Two identical environments exist; the router/load balancer instantly switches 100% of traffic from Blue to Green after verification",
      "options": [
        {
          "id": "o1",
          "text": "By slowly restarting servers one by one over 3 days",
          "isCorrect": true,
          "explanation": "Rolling restart is a rolling deployment."
        },
        {
          "id": "o2",
          "text": "By turning off power to the datacenter",
          "isCorrect": false,
          "explanation": "Power cuts cause downtime."
        }
      ]
    },
    {
      "id": "dep-2",
      "scenario": "How does a Canary deployment minimize blast radius compared to a rolling update?",
      "question": "Routes a small percentage (e.g. 2-5%) of real user traffic to the new version while automated metrics monitor error rates",
      "options": [
        {
          "id": "o1",
          "text": "Deploys only to employees on test laptops",
          "isCorrect": true,
          "explanation": "Canary exposes a tiny slice of production traffic."
        },
        {
          "id": "o2",
          "text": "Deploys code without testing",
          "isCorrect": false,
          "explanation": "Testing is essential."
        }
      ]
    },
    {
      "id": "dep-3",
      "scenario": "What prerequisite is required for database schemas when performing zero-downtime rolling or canary deployments?",
      "question": "Backward and forward compatibility: the database schema must support both the old and new code running concurrently",
      "options": [
        {
          "id": "o1",
          "text": "The database must be dropped and restored from backup",
          "isCorrect": true,
          "explanation": "Dropping DB causes downtime and data loss."
        },
        {
          "id": "o2",
          "text": "All database tables must have only 1 column",
          "isCorrect": false,
          "explanation": "Column count is arbitrary."
        }
      ]
    },
    {
      "id": "dep-4",
      "scenario": "What is automated metric-based rollback in modern CI/CD canary pipelines?",
      "question": "The deployment pipeline automatically cancels rollout and restores the previous stable version if error rate or latency exceeds SLOs",
      "options": [
        {
          "id": "o1",
          "text": "A human engineer watching a dashboard all night",
          "isCorrect": true,
          "explanation": "Human watching is slow and prone to error."
        },
        {
          "id": "o2",
          "text": "A weekly cron job that reboots servers",
          "isCorrect": false,
          "explanation": "Cron reboots are not canary rollbacks."
        }
      ]
    }
  ],
  "sre-sli-slo-resilience": [
    {
      "id": "sre-1",
      "scenario": "In Site Reliability Engineering (SRE), what is the relationship between an SLI, an SLO, and an SLA?",
      "question": "SLI is the metric; SLO is the internal reliability target; SLA is the contract with legal/financial penalties for breach",
      "options": [
        {
          "id": "o1",
          "text": "They are 3 different names for CPU usage",
          "isCorrect": true,
          "explanation": "They govern reliability."
        },
        {
          "id": "o2",
          "text": "SLO is always 100% availability for all services",
          "isCorrect": false,
          "explanation": "100% availability is economically impossible and an anti-pattern."
        }
      ]
    },
    {
      "id": "sre-2",
      "scenario": "What is an Error Budget in SRE?",
      "question": "The allowable downtime/failure rate (e.g. 0.1% for 99.9% SLO) used to balance innovation velocity with operational stability",
      "options": [
        {
          "id": "o1",
          "text": "The annual budget spent on server hardware",
          "isCorrect": true,
          "explanation": "Hardware costs are CapEx/OpEx."
        },
        {
          "id": "o2",
          "text": "Money refunded to angry customers",
          "isCorrect": false,
          "explanation": "Refunds are SLA breaches."
        }
      ]
    },
    {
      "id": "sre-3",
      "scenario": "How does a Circuit Breaker pattern protect microservices from cascading failures?",
      "question": "It trips into an Open state when downstream failure rates spike, immediately returning fallbacks without waiting for timeouts",
      "options": [
        {
          "id": "o1",
          "text": "It cuts the electrical power cord to the server",
          "isCorrect": true,
          "explanation": "It is a software resilience pattern."
        },
        {
          "id": "o2",
          "text": "It permanently deletes failing microservices",
          "isCorrect": false,
          "explanation": "Services should recover, not be deleted."
        }
      ]
    },
    {
      "id": "sre-4",
      "scenario": "Why should exponential backoff retries always include randomized Jitter?",
      "question": "To prevent retry storms (thundering herds) where thousands of clients retry at the exact same synchronized second",
      "options": [
        {
          "id": "o1",
          "text": "To make network packets change color",
          "isCorrect": true,
          "explanation": "Packets don't have colors."
        },
        {
          "id": "o2",
          "text": "Because random numbers use less CPU",
          "isCorrect": false,
          "explanation": "Jitter prevents traffic spikes."
        }
      ]
    }
  ],
  "observability-opentelemetry": [
    {
      "id": "otel-1",
      "scenario": "What are the Three Pillars of Observability unified under OpenTelemetry (OTel)?",
      "question": "Traces, Metrics, and Logs",
      "options": [
        {
          "id": "o1",
          "text": "HTML, CSS, and JavaScript",
          "isCorrect": true,
          "explanation": "Web frontend technologies."
        },
        {
          "id": "o2",
          "text": "CPU, RAM, and Disk",
          "isCorrect": false,
          "explanation": "Hardware metrics alone are insufficient."
        }
      ]
    },
    {
      "id": "otel-2",
      "scenario": "What is the primary role of Distributed Tracing in a microservices architecture?",
      "question": "Assigns a unique Trace-ID to track the full lifecycle, latency breakdown, and error path of a request across all services",
      "options": [
        {
          "id": "o1",
          "text": "Compresses log files into zip archives",
          "isCorrect": true,
          "explanation": "Compression is archiving."
        },
        {
          "id": "o2",
          "text": "Encrypts database backups",
          "isCorrect": false,
          "explanation": "Encryption is security."
        }
      ]
    },
    {
      "id": "otel-3",
      "scenario": "In Prometheus and metrics databases, why is 'High Cardinality' (e.g. putting user IDs in metric label tags) dangerous?",
      "question": "It creates millions of individual time-series, consuming massive RAM and crashing the metrics database",
      "options": [
        {
          "id": "o1",
          "text": "It speeds up metrics queries by 100x",
          "isCorrect": true,
          "explanation": "High cardinality destroys performance."
        },
        {
          "id": "o2",
          "text": "It automatically logs out all users",
          "isCorrect": false,
          "explanation": "It doesn't affect auth sessions."
        }
      ]
    },
    {
      "id": "otel-4",
      "scenario": "What are Google's Four Golden Signals for monitoring distributed systems?",
      "question": "Latency, Traffic, Errors, and Saturation",
      "options": [
        {
          "id": "o1",
          "text": "Clicks, Likes, Shares, and Comments",
          "isCorrect": true,
          "explanation": "Social media engagement."
        },
        {
          "id": "o2",
          "text": "HTML, CSS, JSON, and XML",
          "isCorrect": false,
          "explanation": "Data formats."
        }
      ]
    }
  ],
  "incident-response-operations": [
    {
      "id": "inc-1",
      "scenario": "During a major production incident (SEV-1), what is the role of the Incident Commander (IC)?",
      "question": "Leads and coordinates response, delegates debugging, and manages operational tempo without doing hands-on coding",
      "options": [
        {
          "id": "o1",
          "text": "Writes all code patches alone while on mute",
          "isCorrect": true,
          "explanation": "ICs coordinate; they don't tunnel-vision on code."
        },
        {
          "id": "o2",
          "text": "Blames the engineer who made the commit",
          "isCorrect": false,
          "explanation": "Blaming is toxic and anti-SRE."
        }
      ]
    },
    {
      "id": "inc-2",
      "scenario": "What is the defining characteristic of a Blameless Post-Mortem?",
      "question": "Focuses on identifying systemic vulnerabilities, timeline gaps, and architectural safeguards rather than punishing human error",
      "options": [
        {
          "id": "o1",
          "text": "Blaming the junior engineer who pushed the commit",
          "isCorrect": true,
          "explanation": "Blame culture breeds fear and cover-ups."
        },
        {
          "id": "o2",
          "text": "Hiding the incident from executives and customers",
          "isCorrect": false,
          "explanation": "Transparency is essential."
        }
      ]
    },
    {
      "id": "inc-3",
      "scenario": "What is an operational Runbook (Playbook)?",
      "question": "A step-by-step verified guide for diagnosing, mitigating, and recovering from specific known production alerts and failures",
      "options": [
        {
          "id": "o1",
          "text": "A novel written by the CTO",
          "isCorrect": true,
          "explanation": "Novels are literature."
        },
        {
          "id": "o2",
          "text": "A list of office meeting rooms",
          "isCorrect": false,
          "explanation": "Meeting rooms are facility management."
        }
      ]
    },
    {
      "id": "inc-4",
      "scenario": "What must every completed post-mortem produce to ensure the team actually improves?",
      "question": "Tracked, prioritized engineering action items with assigned owners to prevent recurrence of the failure mode",
      "options": [
        {
          "id": "o1",
          "text": "A certificate of attendance for the incident call",
          "isCorrect": true,
          "explanation": "Certificates don't fix bugs."
        },
        {
          "id": "o2",
          "text": "A complete rewrite of the entire codebase",
          "isCorrect": false,
          "explanation": "Total rewrites are rarely justified."
        }
      ]
    }
  ],
  "accessibility-inclusive": [
    {
      "id": "a11y-1",
      "scenario": "The W3C Web Content Accessibility Guidelines (WCAG 2.2) are structured around which four foundational principles (POUR)?",
      "question": "Perceivable, Operable, Understandable, and Robust",
      "options": [
        {
          "id": "o1",
          "text": "Professional, Optimized, Universal, and Responsive",
          "isCorrect": true,
          "explanation": "POUR is the official W3C taxonomy."
        },
        {
          "id": "o2",
          "text": "Page, Object, User, and Route",
          "isCorrect": false,
          "explanation": "Object/User is not WCAG."
        }
      ]
    },
    {
      "id": "a11y-2",
      "scenario": "Why is replacing native HTML '<button>' with '<div onClick={...}>' an accessibility violation?",
      "question": "div elements lack keyboard focusability (Tab key), Enter/Space key triggers, and screen reader role announcements",
      "options": [
        {
          "id": "o1",
          "text": "div elements consume more RAM than button elements",
          "isCorrect": true,
          "explanation": "RAM difference is negligible."
        },
        {
          "id": "o2",
          "text": "divs are deprecated in HTML5",
          "isCorrect": false,
          "explanation": "divs are valid HTML."
        }
      ]
    },
    {
      "id": "a11y-3",
      "scenario": "What CSS media query must be respected to accommodate users prone to vestibular motion sickness?",
      "question": "@media (prefers-reduced-motion: reduce)",
      "options": [
        {
          "id": "o1",
          "text": "@media (orientation: landscape)",
          "isCorrect": true,
          "explanation": "Orientation is screen rotation."
        },
        {
          "id": "o2",
          "text": "@media (max-width: 768px)",
          "isCorrect": false,
          "explanation": "Width is responsive breakpoint."
        }
      ]
    },
    {
      "id": "a11y-4",
      "scenario": "Why should a web interface never rely solely on color (e.g. red text alone) to convey error status?",
      "question": "Color-blind users (affecting 8% of males) cannot distinguish red from green/gray without an accompanying icon or text label",
      "options": [
        {
          "id": "o1",
          "text": "Colors are not supported on smartphones",
          "isCorrect": true,
          "explanation": "Colors are universal on modern displays."
        },
        {
          "id": "o2",
          "text": "Red color uses more battery power on OLED",
          "isCorrect": false,
          "explanation": "Battery difference is trivial compared to a11y."
        }
      ]
    }
  ],
  "engineering-culture-ethics": [
    {
      "id": "cult-1",
      "scenario": "Google's multi-year Project Aristotle study discovered what factor to be the #1 predictor of high-performing engineering teams?",
      "question": "Psychological Safety (team members feel safe to take risks, ask questions, and admit mistakes openly)",
      "options": [
        {
          "id": "o1",
          "text": "Having the highest average IQ scores",
          "isCorrect": true,
          "explanation": "Individual IQ does not predict team success."
        },
        {
          "id": "o2",
          "text": "Working 80 hours per week in an office",
          "isCorrect": false,
          "explanation": "Long hours correlate with burnout and defects."
        }
      ]
    },
    {
      "id": "cult-2",
      "scenario": "What are the Four Key DORA (DevOps Research and Assessment) metrics for software delivery performance?",
      "question": "Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Time to Restore Service",
      "options": [
        {
          "id": "o1",
          "text": "Lines of Code, Number of Commits, Hours Logged, and Keystrokes",
          "isCorrect": true,
          "explanation": "Lines of code incentivizes bloat."
        },
        {
          "id": "o2",
          "text": "Number of Meetings, Bugs Reported, Jira Tickets Closed, and Pull Requests Open",
          "isCorrect": false,
          "explanation": "Jira ticket counts encourage gaming the system."
        }
      ]
    },
    {
      "id": "cult-3",
      "scenario": "What is the primary objective of a constructive, blameless code review?",
      "question": "To evaluate architectural correctness, test coverage, and security while fostering knowledge sharing across the team",
      "options": [
        {
          "id": "o1",
          "text": "To nitpick trivial whitespace formatting that a linter should handle",
          "isCorrect": true,
          "explanation": "Linters and formatters (Prettier) handle syntax."
        },
        {
          "id": "o2",
          "text": "To prove intellectual superiority over junior developers",
          "isCorrect": false,
          "explanation": "Gatekeeping harms psychological safety."
        }
      ]
    },
    {
      "id": "cult-4",
      "scenario": "Why must professional software engineers reject 'Dark Patterns' in user interface design?",
      "question": "Dark patterns deceive and manipulate users against their best interests (e.g. hidden subscriptions, deceptive opt-outs), violating engineering ethics",
      "options": [
        {
          "id": "o1",
          "text": "Dark patterns make web pages load 10 seconds slower",
          "isCorrect": true,
          "explanation": "Speed is unrelated to UI deception."
        },
        {
          "id": "o2",
          "text": "Dark patterns only work on desktop browsers",
          "isCorrect": false,
          "explanation": "Dark patterns occur across mobile and web."
        }
      ]
    }
  ]
};
