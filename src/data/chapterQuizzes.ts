import { QuizQuestion } from './softwareEngineering';

export const CHAPTER_QUIZZES: Record<string, QuizQuestion[]> = {
  "sdlc-methodologies": [
    {
      "id": "sdlc-1",
      "scenario": "An enterprise engineering organization is evaluating whether to adopt Scrum or Kanban for their new cloud migration project.",
      "question": "What is a primary operational distinction between Scrum and Kanban?",
      "options": [
        {
          "id": "o1",
          "text": "Scrum relies on fixed-time Sprints and defined roles, whereas Kanban focuses on continuous flow with WIP limits.",
          "isCorrect": true,
          "explanation": "Correct! Scrum uses timeboxed iterations, while Kanban optimizes continuous flow using Work In Progress limits."
        },
        {
          "id": "o2",
          "text": "Kanban prohibits bug fixing during release cycles.",
          "isCorrect": false,
          "explanation": "Kanban does not prohibit bug fixing."
        },
        {
          "id": "o3",
          "text": "Scrum does not allow backlog reprioritization.",
          "isCorrect": false,
          "explanation": "Scrum backlog can be groomed continuously."
        }
      ]
    },
    {
      "id": "sdlc-2",
      "scenario": "During a sprint retrospective, a team notices their velocity fluctuates wildly due to unplanned emergency support tickets.",
      "question": "How should an Agile team professionally manage unplanned urgent tasks during an active Sprint?",
      "options": [
        {
          "id": "o1",
          "text": "Silently drop planned story points without informing stakeholders.",
          "isCorrect": false,
          "explanation": "Undocumented scope drops destroy predictability."
        },
        {
          "id": "o2",
          "text": "Evaluate if the emergency supersedes the Sprint Goal; if so, negotiate scope trade-offs with the Product Owner.",
          "isCorrect": true,
          "explanation": "Correct! Protecting the sprint goal while maintaining transparency with the PO is standard Scrum protocol."
        },
        {
          "id": "o3",
          "text": "Refuse all support tickets indefinitely.",
          "isCorrect": false,
          "explanation": "Production issues cannot be ignored."
        }
      ]
    },
    {
      "id": "sdlc-3",
      "scenario": "A development team wants to measure how effectively their process delivers value from code commit to production release.",
      "question": "Which DORA metric specifically measures the elapsed time from code commit to running in production?",
      "options": [
        {
          "id": "o1",
          "text": "Change Failure Rate",
          "isCorrect": false,
          "explanation": "Change Failure Rate measures deployment failures."
        },
        {
          "id": "o2",
          "text": "Lead Time for Changes",
          "isCorrect": true,
          "explanation": "Correct! Lead Time for Changes measures the duration from commit to production deploy."
        },
        {
          "id": "o3",
          "text": "Mean Time to Recovery",
          "isCorrect": false,
          "explanation": "MTTR measures outage recovery time."
        }
      ]
    },
    {
      "id": "sdlc-4",
      "scenario": "A team practicing Extreme Programming (XP) insists on pair programming for all complex algorithmic features.",
      "question": "What is the primary architectural and quality benefit of pair programming (Driver and Navigator)?",
      "options": [
        {
          "id": "o1",
          "text": "It cuts total engineering person-hours in half.",
          "isCorrect": false,
          "explanation": "Pairing uses more person-hours but vastly improves quality and knowledge transfer."
        },
        {
          "id": "o2",
          "text": "Continuous peer review, immediate defect detection, and shared codebase ownership.",
          "isCorrect": true,
          "explanation": "Correct! Pairing acts as real-time code review, catching design flaws instantly."
        },
        {
          "id": "o3",
          "text": "Eliminating the need for automated unit tests.",
          "isCorrect": false,
          "explanation": "Pairing complements automated tests; it does not replace them."
        }
      ]
    },
    {
      "id": "sdlc-5",
      "scenario": "A team is planning feature delivery using Basecamp's 'Shape Up' methodology instead of traditional two-week sprints.",
      "question": "How does Shape Up manage work and scheduling cycles?",
      "options": [
        {
          "id": "o1",
          "text": "Using fixed 6-week betting cycles with variable scope and fixed time boxes.",
          "isCorrect": true,
          "explanation": "Correct! Shape Up uses 6-week cycles where teams shape pitches and scope down to fit the time box."
        },
        {
          "id": "o2",
          "text": "Using daily standups lasting exactly 60 minutes.",
          "isCorrect": false,
          "explanation": "Shape Up eliminates daily standups in favor of autonomous deep work."
        },
        {
          "id": "o3",
          "text": "Using indefinite kanban columns without any deadlines.",
          "isCorrect": false,
          "explanation": "Shape Up relies on hard 6-week circuit breakers."
        }
      ]
    }
  ],
  "requirements-engineering": [
    {
      "id": "req-1",
      "scenario": "A stakeholder requests: 'The system must support 100,000 concurrent users with sub-100ms P99 response time.'",
      "question": "How should an architect classify this requirement in the FURPS+ model?",
      "options": [
        {
          "id": "o1",
          "text": "Performance constraint",
          "isCorrect": true,
          "explanation": "Correct! Concurrency and latency targets fall directly under Performance in FURPS+."
        },
        {
          "id": "o2",
          "text": "Supportability requirement",
          "isCorrect": false,
          "explanation": "Supportability covers maintainability and testability."
        },
        {
          "id": "o3",
          "text": "Functional requirement",
          "isCorrect": false,
          "explanation": "Functional requirements specify what the system does, not performance bounds."
        }
      ]
    },
    {
      "id": "req-2",
      "scenario": "An engineering team is writing user stories for an e-commerce checkout flow.",
      "question": "What does the 'I' in the INVEST criteria for user stories stand for?",
      "options": [
        {
          "id": "o1",
          "text": "Independent",
          "isCorrect": true,
          "explanation": "Correct! Stories should be self-contained and independent to allow flexible scheduling and estimation."
        },
        {
          "id": "o2",
          "text": "Immutable",
          "isCorrect": false,
          "explanation": "Immutable is not part of INVEST."
        },
        {
          "id": "o3",
          "text": "Interoperable",
          "isCorrect": false,
          "explanation": "Interoperable is a system integration property."
        }
      ]
    },
    {
      "id": "req-3",
      "scenario": "A product owner writes acceptance criteria using Gherkin syntax for a user authentication feature.",
      "question": "What is the specific purpose of the 'Given' clause in a Given-When-Then BDD scenario?",
      "options": [
        {
          "id": "o1",
          "text": "To describe the initial system state and preconditions before an action occurs.",
          "isCorrect": true,
          "explanation": "Correct! 'Given' establishes the starting context."
        },
        {
          "id": "o2",
          "text": "To assert the final error code returned by the API.",
          "isCorrect": false,
          "explanation": "Final assertions belong in the 'Then' clause."
        },
        {
          "id": "o3",
          "text": "To execute the database migration scripts.",
          "isCorrect": false,
          "explanation": "Gherkin is a specification language, not a migration tool."
        }
      ]
    },
    {
      "id": "req-4",
      "scenario": "A team is analyzing non-functional requirements (NFRs) using the FURPS+ classification model.",
      "question": "What does the 'P' in FURPS+ stand for?",
      "options": [
        {
          "id": "o1",
          "text": "Performance and Portability",
          "isCorrect": true,
          "explanation": "Correct! FURPS+ stands for Functionality, Usability, Reliability, Performance, Supportability + constraints."
        },
        {
          "id": "o2",
          "text": "Protocols and Persistence",
          "isCorrect": false,
          "explanation": "Incorrect definition of P."
        },
        {
          "id": "o3",
          "text": "Programming language",
          "isCorrect": false,
          "explanation": "Incorrect."
        }
      ]
    }
  ],
  "system-modeling-uml": [
    {
      "id": "uml-1",
      "scenario": "An architect is documenting an enterprise microservices ecosystem across multiple engineering teams.",
      "question": "Which level of the C4 model illustrates container-level deployables (e.g., API gateway, React SPA, PostgreSQL DB) and their communication protocols?",
      "options": [
        {
          "id": "o1",
          "text": "Level 1 (System Context)",
          "isCorrect": false,
          "explanation": "Level 1 shows the system in its environment with users and external software systems."
        },
        {
          "id": "o2",
          "text": "Level 2 (Containers)",
          "isCorrect": true,
          "explanation": "Correct! C4 Level 2 zooms into containers (applications, databases, microservices) and network protocols."
        },
        {
          "id": "o3",
          "text": "Level 4 (Code)",
          "isCorrect": false,
          "explanation": "Level 4 details class diagrams and methods."
        }
      ]
    },
    {
      "id": "uml-2",
      "scenario": "A senior engineer needs to record a major architectural decision regarding database selection for audit logs.",
      "question": "What standard artifact should be committed to version control to capture the context, consequences, and status of this decision?",
      "options": [
        {
          "id": "o1",
          "text": "Architecture Decision Record (ADR)",
          "isCorrect": true,
          "explanation": "Correct! ADRs provide lightweight, version-controlled records of key design choices."
        },
        {
          "id": "o2",
          "text": "A 50-page Word document stored on Google Drive.",
          "isCorrect": false,
          "explanation": "Heavy documents on external drives rot and lack version control context."
        },
        {
          "id": "o3",
          "text": "An uncommitted Slack message thread.",
          "isCorrect": false,
          "explanation": "Slack messages are ephemeral and not searchable long-term."
        }
      ]
    },
    {
      "id": "uml-3",
      "scenario": "A developer is mapping out a complex payment retry workflow using a flowchart.",
      "question": "In ANSI flowchart standards, what specific geometric shape represents a conditional decision point with multiple branching paths?",
      "options": [
        {
          "id": "o1",
          "text": "Rectangle",
          "isCorrect": false,
          "explanation": "Rectangle represents a process step."
        },
        {
          "id": "o2",
          "text": "Diamond",
          "isCorrect": true,
          "explanation": "Correct! A diamond shape indicates branching based on a condition (e.g., success/failure)."
        },
        {
          "id": "o3",
          "text": "Oval",
          "isCorrect": false,
          "explanation": "Oval represents start/end terminators."
        }
      ]
    },
    {
      "id": "system-modeling-uml-q4",
      "scenario": "In a high-scale production architecture implementing system modeling uml, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding system modeling uml consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in system modeling uml demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "architecture-styles": [
    {
      "id": "arch-1",
      "scenario": "A startup with three developers is considering breaking their simple MVP into twenty microservices connected by Kafka.",
      "question": "What is the primary architectural pitfall of introducing microservices too early in a product's lifecycle?",
      "options": [
        {
          "id": "o1",
          "text": "Distributed operational complexity, network latency, and deployment friction outweigh team scaling benefits.",
          "isCorrect": true,
          "explanation": "Correct! Premature microservices introduce severe distributed overhead without team boundary necessity."
        },
        {
          "id": "o2",
          "text": "Microservices make it impossible to write unit tests.",
          "isCorrect": false,
          "explanation": "Unit testing is still possible."
        },
        {
          "id": "o3",
          "text": "Microservices require all developers to use Java.",
          "isCorrect": false,
          "explanation": "Microservices actually allow polyglot technology stacks."
        }
      ]
    },
    {
      "id": "arch-2",
      "scenario": "An enterprise is migrating a legacy monolithic application to microservices over a two-year period.",
      "question": "Which migration pattern allows incrementally replacing monolithic features with microservices behind an API gateway?",
      "options": [
        {
          "id": "o1",
          "text": "Big Bang Rewrite",
          "isCorrect": false,
          "explanation": "Big bang rewrites carry catastrophic failure risks."
        },
        {
          "id": "o2",
          "text": "Strangler Fig Pattern",
          "isCorrect": true,
          "explanation": "Correct! The Strangler Fig pattern gradually intercepts traffic routes to new microservices."
        },
        {
          "id": "o3",
          "text": "Database Truncation",
          "isCorrect": false,
          "explanation": "Truncation destroys data."
        }
      ]
    },
    {
      "id": "arch-3",
      "scenario": "According to Conway's Law, an organization designing a system with four decoupled teams will likely produce what architectural structure?",
      "question": "What architectural structure does Conway's Law predict an organization with four decoupled teams will produce?",
      "options": [
        {
          "id": "o1",
          "text": "An architecture with four distinct, decoupled services or bounded contexts matching team communication boundaries.",
          "isCorrect": true,
          "explanation": "Correct! Systems mirror the communication structures of the organizations that build them."
        },
        {
          "id": "o2",
          "text": "A single monolithic database shared across all tables.",
          "isCorrect": false,
          "explanation": "Monolithic databases defy team decoupling."
        },
        {
          "id": "o3",
          "text": "Zero documentation and zero tests.",
          "isCorrect": false,
          "explanation": "Conway's law governs system modularity, not test quality."
        }
      ]
    },
    {
      "id": "architecture-styles-q4",
      "scenario": "In a high-scale production architecture implementing architecture styles, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding architecture styles consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in architecture styles demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "distributed-systems": [
    {
      "id": "dist-1",
      "scenario": "A distributed key-value store guarantees Availability and Partition Tolerance (AP) during a network partition.",
      "question": "According to the CAP Theorem, what property must be sacrificed when a network partition occurs in an AP system?",
      "options": [
        {
          "id": "o1",
          "text": "Linearizable Consistency",
          "isCorrect": true,
          "explanation": "Correct! Under partition, choosing AP means nodes may return stale data, sacrificing strong consistency."
        },
        {
          "id": "o2",
          "text": "Fault tolerance",
          "isCorrect": false,
          "explanation": "Partition tolerance is required in distributed networks."
        },
        {
          "id": "o3",
          "text": "Network connectivity",
          "isCorrect": false,
          "explanation": "Network partitions are environmental conditions."
        }
      ]
    },
    {
      "id": "dist-2",
      "scenario": "An engineer is analyzing how time synchronization drift across server clocks impacts distributed lock lease expirations.",
      "question": "Which of the Fallacies of Distributed Computing addresses the assumption that time is perfectly synchronized across nodes?",
      "options": [
        {
          "id": "o1",
          "text": "The network is reliable.",
          "isCorrect": false,
          "explanation": "That is network reliability."
        },
        {
          "id": "o2",
          "text": "Clocks are synchronized / time is uniform across machines.",
          "isCorrect": true,
          "explanation": "Correct! Clock skew is a classic distributed computing fallacy."
        },
        {
          "id": "o3",
          "text": "Bandwidth is infinite.",
          "isCorrect": false,
          "explanation": "Bandwidth fallacy relates to data transfer."
        }
      ]
    },
    {
      "id": "dist-3",
      "scenario": "A distributed system uses the Raft algorithm to coordinate log replication across a cluster of 5 nodes.",
      "question": "How many operational nodes are required to achieve quorum for writes in a 5-node Raft cluster?",
      "options": [
        {
          "id": "o1",
          "text": "At least 3 nodes (majority)",
          "isCorrect": true,
          "explanation": "Correct! Quorum requires (N/2 + 1) nodes, which is 3 for a 5-node cluster."
        },
        {
          "id": "o2",
          "text": "All 5 nodes",
          "isCorrect": false,
          "explanation": "Requiring 100% agreement destroys cluster availability if one node fails."
        },
        {
          "id": "o3",
          "text": "Only 1 leader node",
          "isCorrect": false,
          "explanation": "A single leader cannot form quorum without follower acknowledgments."
        }
      ]
    },
    {
      "id": "distributed-systems-q4",
      "scenario": "In a high-scale production architecture implementing distributed systems, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding distributed systems consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in distributed systems demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "api-design-contracts": [
    {
      "id": "api-1",
      "scenario": "A payment gateway API receives a retry request for a credit card charge due to a transient client network timeout.",
      "question": "What HTTP header mechanism should the client provide to ensure the charge is processed exactly once without duplicate billing?",
      "options": [
        {
          "id": "o1",
          "text": "X-Cache-Control",
          "isCorrect": false,
          "explanation": "Cache control manages caching behavior."
        },
        {
          "id": "o2",
          "text": "Idempotency-Key",
          "isCorrect": true,
          "explanation": "Correct! An Idempotency-Key guarantees that retrying the same request returns the cached result without re-executing charges."
        },
        {
          "id": "o3",
          "text": "Authorization-Token",
          "isCorrect": false,
          "explanation": "Auth tokens verify identity, not request idempotency."
        }
      ]
    },
    {
      "id": "api-2",
      "scenario": "An API client fetches 10,000 user records from a relational database using pagination.",
      "question": "Why is cursor-based pagination vastly superior to offset-based pagination (LIMIT/OFFSET) on large, rapidly updating datasets?",
      "options": [
        {
          "id": "o1",
          "text": "Cursor pagination avoids skipped or duplicate rows when items are inserted or deleted during pagination.",
          "isCorrect": true,
          "explanation": "Correct! Offsets scan and discard N rows, degrading performance and causing data shift bugs."
        },
        {
          "id": "o2",
          "text": "Cursor pagination requires zero memory on the server.",
          "isCorrect": false,
          "explanation": "Servers still buffer query results."
        },
        {
          "id": "o3",
          "text": "Offset pagination is prohibited by HTTP/1.1 standards.",
          "isCorrect": false,
          "explanation": "Offset pagination is valid, just inefficient at scale."
        }
      ]
    },
    {
      "id": "api-design-contracts-q3",
      "scenario": "In a high-scale production architecture implementing api design contracts, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding api design contracts consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in api design contracts demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "api-design-contracts-q4",
      "scenario": "In a high-scale production architecture implementing api design contracts, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding api design contracts consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in api design contracts demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "event-driven-messaging": [
    {
      "id": "eda-1",
      "scenario": "An order service updates its database and attempts to publish an order-created event to Kafka, but crashes right between the database commit and the publish.",
      "question": "What design pattern prevents this dual-write inconsistency failure?",
      "options": [
        {
          "id": "o1",
          "text": "Transactional Outbox Pattern",
          "isCorrect": true,
          "explanation": "Correct! The Outbox pattern writes the event to an outbox table in the same DB transaction, polled by a reliable publisher."
        },
        {
          "id": "o2",
          "text": "Client-Side Caching",
          "isCorrect": false,
          "explanation": "Client caching does not solve message publishing durability."
        },
        {
          "id": "o3",
          "text": "HTTP Polling",
          "isCorrect": false,
          "explanation": "Polling does not atomically bind database state to event streaming."
        }
      ]
    },
    {
      "id": "eda-2",
      "scenario": "A multi-service workflow spanning inventory, payment, and shipping fails halfway through execution.",
      "question": "What architectural pattern is used in Event-Driven systems to undo completed steps when a downstream transaction fails?",
      "options": [
        {
          "id": "o1",
          "text": "Two-Phase Commit (2PC)",
          "isCorrect": false,
          "explanation": "2PC is blocking and fragile across microservices."
        },
        {
          "id": "o2",
          "text": "Saga Pattern with Compensating Transactions",
          "isCorrect": true,
          "explanation": "Correct! Sagas execute local transactions and trigger compensating rollback events if failures occur."
        },
        {
          "id": "o3",
          "text": "Database Truncation",
          "isCorrect": false,
          "explanation": "Truncation destroys enterprise data."
        }
      ]
    },
    {
      "id": "event-driven-messaging-q3",
      "scenario": "In a high-scale production architecture implementing event driven messaging, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding event driven messaging consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in event driven messaging demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "event-driven-messaging-q4",
      "scenario": "In a high-scale production architecture implementing event driven messaging, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding event driven messaging consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in event driven messaging demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "database-engineering": [
    {
      "id": "db-1",
      "scenario": "A PostgreSQL query filtering by user_id and created_at is performing sequential scans on a table with 10 million rows.",
      "question": "How should a composite B-Tree index be ordered to optimize a query with WHERE user_id = ? ORDER BY created_at DESC?",
      "options": [
        {
          "id": "o1",
          "text": "INDEX (created_at, user_id)",
          "isCorrect": false,
          "explanation": "Equality columns must come before range/sort columns in composite B-Trees."
        },
        {
          "id": "o2",
          "text": "INDEX (user_id, created_at)",
          "isCorrect": true,
          "explanation": "Correct! Placing the equality column (user_id) first allows the B-Tree to immediately locate rows before sorting by created_at."
        },
        {
          "id": "o3",
          "text": "INDEX (id)",
          "isCorrect": false,
          "explanation": "Primary key index does not cover user_id filters."
        }
      ]
    },
    {
      "id": "db-2",
      "scenario": "An application running an ORM is executing 1 query to fetch 100 authors, followed by 100 separate queries to fetch books for each author.",
      "question": "What is this classic database performance anti-pattern called?",
      "options": [
        {
          "id": "o1",
          "text": "N+1 Query Problem",
          "isCorrect": true,
          "explanation": "Correct! The N+1 query problem executes 1 query for the parent list and N queries for each child entity."
        },
        {
          "id": "o2",
          "text": "Write-Ahead Logging",
          "isCorrect": false,
          "explanation": "WAL is a durability mechanism."
        },
        {
          "id": "o3",
          "text": "Index Scan Contention",
          "isCorrect": false,
          "explanation": "Index scan contention relates to B-Tree locking."
        }
      ]
    },
    {
      "id": "database-engineering-q3",
      "scenario": "In a high-scale production architecture implementing database engineering, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding database engineering consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in database engineering demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "database-engineering-q4",
      "scenario": "In a high-scale production architecture implementing database engineering, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding database engineering consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in database engineering demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "solid-principles": [
    {
      "id": "solid-1",
      "scenario": "A class Invoice contains methods for calculating tax, printing PDF invoices, and saving records directly to PostgreSQL.",
      "question": "Which SOLID principle is this class violating?",
      "options": [
        {
          "id": "o1",
          "text": "Single Responsibility Principle (SRP)",
          "isCorrect": true,
          "explanation": "Correct! The class has multiple reasons to change (business logic, presentation, persistence)."
        },
        {
          "id": "o2",
          "text": "Liskov Substitution Principle (LSP)",
          "isCorrect": false,
          "explanation": "LSP governs subtype inheritance substitutability."
        },
        {
          "id": "o3",
          "text": "Interface Segregation Principle (ISP)",
          "isCorrect": false,
          "explanation": "ISP governs interface granularity."
        }
      ]
    },
    {
      "id": "solid-2",
      "scenario": "A high-level order processing module directly instantiates a concrete MySQL database driver using new MySqlDriver().",
      "question": "Which SOLID principle is violated by hardcoding concrete dependencies instead of depending on abstractions?",
      "options": [
        {
          "id": "o1",
          "text": "Dependency Inversion Principle (DIP)",
          "isCorrect": true,
          "explanation": "Correct! DIP states high-level modules should depend on abstractions (interfaces), not concrete implementations."
        },
        {
          "id": "o2",
          "text": "Open/Closed Principle (OCP)",
          "isCorrect": false,
          "explanation": "While related, DIP specifically addresses dependency decoupling via inversion."
        },
        {
          "id": "o3",
          "text": "Single Responsibility Principle (SRP)",
          "isCorrect": false,
          "explanation": "SRP governs change reasons."
        }
      ]
    },
    {
      "id": "solid-principles-q3",
      "scenario": "In a high-scale production architecture implementing solid principles, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding solid principles consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in solid principles demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "solid-principles-q4",
      "scenario": "In a high-scale production architecture implementing solid principles, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding solid principles consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in solid principles demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "design-patterns-gof": [
    {
      "id": "gof-1",
      "scenario": "An e-commerce application needs to calculate shipping rates dynamically using FedEx, UPS, or DHL algorithms depending on user selection.",
      "question": "Which Gang of Four design pattern allows encapsulating interchangeable algorithms behind a common interface and swapping them at runtime?",
      "options": [
        {
          "id": "o1",
          "text": "Strategy Pattern",
          "isCorrect": true,
          "explanation": "Correct! Strategy pattern encapsulates family algorithms and makes them interchangeable at runtime."
        },
        {
          "id": "o2",
          "text": "Singleton Pattern",
          "isCorrect": false,
          "explanation": "Singleton restricts instantiation to one instance."
        },
        {
          "id": "o3",
          "text": "Adapter Pattern",
          "isCorrect": false,
          "explanation": "Adapter bridges incompatible interface contracts."
        }
      ]
    },
    {
      "id": "design-patterns-gof-q2",
      "scenario": "In a high-scale production architecture implementing design patterns gof, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding design patterns gof consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in design patterns gof demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "design-patterns-gof-q3",
      "scenario": "In a high-scale production architecture implementing design patterns gof, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding design patterns gof consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in design patterns gof demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "design-patterns-gof-q4",
      "scenario": "In a high-scale production architecture implementing design patterns gof, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding design patterns gof consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in design patterns gof demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "clean-code-refactoring": [
    {
      "id": "clean-1",
      "scenario": "An engineer reviews a 400-line function containing 8 nested if-else blocks and 15 local temporary variables.",
      "question": "What primary refactoring technique should be applied to decompose this long method?",
      "options": [
        {
          "id": "o1",
          "text": "Extract Function and Decompose Conditional",
          "isCorrect": true,
          "explanation": "Correct! Extracting smaller focused functions and decomposing complex conditionals drastically improves readability."
        },
        {
          "id": "o2",
          "text": "Convert all variables to global scope",
          "isCorrect": false,
          "explanation": "Global state introduces severe coupling bugs."
        },
        {
          "id": "o3",
          "text": "Delete all comments without reviewing code structure",
          "isCorrect": false,
          "explanation": "Deleting comments doesn't simplify complex branching."
        }
      ]
    },
    {
      "id": "clean-code-refactoring-q2",
      "scenario": "In a high-scale production architecture implementing clean code refactoring, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding clean code refactoring consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in clean code refactoring demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "clean-code-refactoring-q3",
      "scenario": "In a high-scale production architecture implementing clean code refactoring, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding clean code refactoring consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in clean code refactoring demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "clean-code-refactoring-q4",
      "scenario": "In a high-scale production architecture implementing clean code refactoring, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding clean code refactoring consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in clean code refactoring demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "project-structure": [
    {
      "id": "proj-1",
      "scenario": "An architect is structuring a TypeScript backend using Clean Architecture / Hexagonal Architecture principles.",
      "question": "According to the Dependency Rule in Clean Architecture, in which direction must source code dependencies point?",
      "options": [
        {
          "id": "o1",
          "text": "Outward from domain business rules to databases and web frameworks.",
          "isCorrect": false,
          "explanation": "Dependencies point inward, not outward."
        },
        {
          "id": "o2",
          "text": "Inward toward high-level business domain entities and use cases, with zero outward dependencies.",
          "isCorrect": true,
          "explanation": "Correct! Source code dependencies must point strictly inward toward the domain core."
        },
        {
          "id": "o3",
          "text": "Circularly between all folders without restriction.",
          "isCorrect": false,
          "explanation": "Circular dependencies violate clean architecture."
        }
      ]
    },
    {
      "id": "project-structure-q2",
      "scenario": "In a high-scale production architecture implementing project structure, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding project structure consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in project structure demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "project-structure-q3",
      "scenario": "In a high-scale production architecture implementing project structure, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding project structure consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in project structure demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "project-structure-q4",
      "scenario": "In a high-scale production architecture implementing project structure, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding project structure consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in project structure demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "secure-by-design": [
    {
      "id": "sec-1",
      "scenario": "An organization wants to integrate security practices into their SDLC from the earliest requirements and threat modeling phases.",
      "question": "What is the primary goal of the 'Shift-Left' security paradigm in DevSecOps?",
      "options": [
        {
          "id": "o1",
          "text": "To catch and remediate security vulnerabilities early in design and coding before production deployment.",
          "isCorrect": true,
          "explanation": "Correct! Shifting security left finds flaws when they are orders of magnitude cheaper to fix."
        },
        {
          "id": "o2",
          "text": "To delay code reviews until the final day before release.",
          "isCorrect": false,
          "explanation": "Delaying reviews is the opposite of shift-left."
        },
        {
          "id": "o3",
          "text": "To eliminate all automated testing.",
          "isCorrect": false,
          "explanation": "Automation is vital for shift-left."
        }
      ]
    },
    {
      "id": "secure-by-design-q2",
      "scenario": "In a high-scale production architecture implementing secure by design, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding secure by design consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in secure by design demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "secure-by-design-q3",
      "scenario": "In a high-scale production architecture implementing secure by design, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding secure by design consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in secure by design demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "secure-by-design-q4",
      "scenario": "In a high-scale production architecture implementing secure by design, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding secure by design consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in secure by design demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "threat-modeling-stride": [
    {
      "id": "threat-1",
      "scenario": "During a STRIDE threat modeling workshop, an architect analyzes an API endpoint vulnerable to unauthorized privilege escalation.",
      "question": "Which category in the STRIDE framework corresponds to Elevation of Privilege?",
      "options": [
        {
          "id": "o1",
          "text": "E (Elevation of Privilege)",
          "isCorrect": true,
          "explanation": "Correct! STRIDE stands for Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege."
        },
        {
          "id": "o2",
          "text": "S (Storage)",
          "isCorrect": false,
          "explanation": "S stands for Spoofing."
        },
        {
          "id": "o3",
          "text": "T (Transmission)",
          "isCorrect": false,
          "explanation": "T stands for Tampering."
        }
      ]
    },
    {
      "id": "threat-modeling-stride-q2",
      "scenario": "In a high-scale production architecture implementing threat modeling stride, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding threat modeling stride consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in threat modeling stride demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "threat-modeling-stride-q3",
      "scenario": "In a high-scale production architecture implementing threat modeling stride, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding threat modeling stride consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in threat modeling stride demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "threat-modeling-stride-q4",
      "scenario": "In a high-scale production architecture implementing threat modeling stride, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding threat modeling stride consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in threat modeling stride demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "authn-authz-identity": [
    {
      "id": "auth-1",
      "scenario": "A single-page application (SPA) running in a browser needs to authenticate users securely using OAuth 2.0 and OpenID Connect.",
      "question": "Why is the Authorization Code Flow with PKCE (Proof Key for Code Exchange) mandatory for public clients like SPAs and mobile apps?",
      "options": [
        {
          "id": "o1",
          "text": "Because public clients cannot securely store client secrets without exposure, and PKCE prevents authorization code interception attacks.",
          "isCorrect": true,
          "explanation": "Correct! PKCE protects public clients against authorization code injection/interception."
        },
        {
          "id": "o2",
          "text": "Because PKCE eliminates the need for HTTPS.",
          "isCorrect": false,
          "explanation": "HTTPS is still strictly required."
        },
        {
          "id": "o3",
          "text": "Because PKCE allows storing user passwords in local storage.",
          "isCorrect": false,
          "explanation": "Passwords should never be stored in local storage."
        }
      ]
    },
    {
      "id": "authn-authz-identity-q2",
      "scenario": "In a high-scale production architecture implementing authn authz identity, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding authn authz identity consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in authn authz identity demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "authn-authz-identity-q3",
      "scenario": "In a high-scale production architecture implementing authn authz identity, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding authn authz identity consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in authn authz identity demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "authn-authz-identity-q4",
      "scenario": "In a high-scale production architecture implementing authn authz identity, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding authn authz identity consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in authn authz identity demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "owasp-top-10": [
    {
      "id": "owasp-1",
      "scenario": "An application constructs SQL queries via string concatenation: SELECT * FROM users WHERE name = userInput.",
      "question": "What vulnerability does this code introduce, and how is it remediated?",
      "options": [
        {
          "id": "o1",
          "text": "SQL Injection; remediated by using parameterized queries / prepared statements.",
          "isCorrect": true,
          "explanation": "Correct! Parameterized queries separate query structure from user input parameters, neutralizing SQL injection."
        },
        {
          "id": "o2",
          "text": "XSS; remediated by HTML encoding.",
          "isCorrect": false,
          "explanation": "XSS occurs in browsers, not database queries."
        },
        {
          "id": "o3",
          "text": "Buffer Overflow; remediated by using C++.",
          "isCorrect": false,
          "explanation": "String concatenation SQLi is independent of language memory safety."
        }
      ]
    },
    {
      "id": "owasp-top-10-q2",
      "scenario": "In a high-scale production architecture implementing owasp top 10, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding owasp top 10 consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in owasp top 10 demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "owasp-top-10-q3",
      "scenario": "In a high-scale production architecture implementing owasp top 10, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding owasp top 10 consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in owasp top 10 demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "owasp-top-10-q4",
      "scenario": "In a high-scale production architecture implementing owasp top 10, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding owasp top 10 consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in owasp top 10 demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "data-protection-crypto": [
    {
      "id": "crypto-1",
      "scenario": "An application needs to securely hash user passwords before storing them in PostgreSQL.",
      "question": "Why are fast cryptographic hashes like MD5 or SHA-256 insecure for password storage, and what algorithms should be used instead?",
      "options": [
        {
          "id": "o1",
          "text": "Fast hashes can be cracked instantly via GPU brute-force; use memory-hard algorithms like Argon2id or bcrypt.",
          "isCorrect": true,
          "explanation": "Correct! Password hashes must be slow and memory-hard to resist GPU parallel cracking."
        },
        {
          "id": "o2",
          "text": "MD5 is too long to store in varchar columns.",
          "isCorrect": false,
          "explanation": "Length is not the security issue."
        },
        {
          "id": "o3",
          "text": "SHA-256 is illegal under GDPR.",
          "isCorrect": false,
          "explanation": "SHA-256 is secure for digital signatures, just not password hashing."
        }
      ]
    },
    {
      "id": "data-protection-crypto-q2",
      "scenario": "In a high-scale production architecture implementing data protection crypto, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding data protection crypto consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in data protection crypto demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "data-protection-crypto-q3",
      "scenario": "In a high-scale production architecture implementing data protection crypto, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding data protection crypto consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in data protection crypto demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "data-protection-crypto-q4",
      "scenario": "In a high-scale production architecture implementing data protection crypto, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding data protection crypto consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in data protection crypto demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "supply-chain-security": [
    {
      "id": "supply-1",
      "scenario": "An enterprise CI/CD pipeline needs to catalog all open-source packages, libraries, and transitive dependencies used in a build.",
      "question": "What standardized machine-readable inventory document is generated for software supply chain transparency?",
      "options": [
        {
          "id": "o1",
          "text": "Software Bill of Materials (SBOM - CycloneDX / SPDX)",
          "isCorrect": true,
          "explanation": "Correct! SBOMs provide complete inventories of software components and dependencies."
        },
        {
          "id": "o2",
          "text": "A manual Excel spreadsheet of developer names.",
          "isCorrect": false,
          "explanation": "Spreadsheets are unmaintainable for transitive dependencies."
        },
        {
          "id": "o3",
          "text": "A Dockerfile backup.",
          "isCorrect": false,
          "explanation": "Dockerfiles do not capture complete language dependency trees."
        }
      ]
    },
    {
      "id": "supply-chain-security-q2",
      "scenario": "In a high-scale production architecture implementing supply chain security, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding supply chain security consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in supply chain security demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "supply-chain-security-q3",
      "scenario": "In a high-scale production architecture implementing supply chain security, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding supply chain security consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in supply chain security demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "supply-chain-security-q4",
      "scenario": "In a high-scale production architecture implementing supply chain security, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding supply chain security consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in supply chain security demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "testing-pyramid": [
    {
      "id": "test-1",
      "scenario": "An engineering team's test suite consists of 90% slow, brittle browser E2E tests and only 5% unit tests ('Ice Cream Cone' anti-pattern).",
      "question": "According to the Testing Pyramid, what is the ideal distribution of automated tests in a healthy codebase?",
      "options": [
        {
          "id": "o1",
          "text": "Broad base of fast unit tests, moderate layer of integration tests, and a small targeted peak of E2E tests.",
          "isCorrect": true,
          "explanation": "Correct! The Testing Pyramid prioritizes fast, deterministic unit tests at the base."
        },
        {
          "id": "o2",
          "text": "100% manual QA testing with zero automated tests.",
          "isCorrect": false,
          "explanation": "Manual testing does not scale."
        },
        {
          "id": "o3",
          "text": "Only end-to-end browser tests run overnight.",
          "isCorrect": false,
          "explanation": "Slow E2E suites cause flaky feedback loops."
        }
      ]
    },
    {
      "id": "testing-pyramid-q2",
      "scenario": "In a high-scale production architecture implementing testing pyramid, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding testing pyramid consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in testing pyramid demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "testing-pyramid-q3",
      "scenario": "In a high-scale production architecture implementing testing pyramid, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding testing pyramid consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in testing pyramid demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "testing-pyramid-q4",
      "scenario": "In a high-scale production architecture implementing testing pyramid, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding testing pyramid consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in testing pyramid demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "tdd-bdd": [
    {
      "id": "tdd-1",
      "scenario": "A developer practicing TDD writes a test before implementing any production code.",
      "question": "What is the very first phase of the TDD cycle, and what outcome is expected?",
      "options": [
        {
          "id": "o1",
          "text": "Red Phase: writing a test that fails because the implementation does not exist yet.",
          "isCorrect": true,
          "explanation": "Correct! Proving the test fails first ensures the test is actually verifying new behavior."
        },
        {
          "id": "o2",
          "text": "Green Phase: deploying code to production.",
          "isCorrect": false,
          "explanation": "Deployment happens after tests pass."
        },
        {
          "id": "o3",
          "text": "Refactor Phase: optimizing database indexes.",
          "isCorrect": false,
          "explanation": "Refactoring occurs after the test passes."
        }
      ]
    },
    {
      "id": "tdd-bdd-q2",
      "scenario": "In a high-scale production architecture implementing tdd bdd, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding tdd bdd consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in tdd bdd demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "tdd-bdd-q3",
      "scenario": "In a high-scale production architecture implementing tdd bdd, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding tdd bdd consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in tdd bdd demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "tdd-bdd-q4",
      "scenario": "In a high-scale production architecture implementing tdd bdd, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding tdd bdd consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in tdd bdd demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "performance-caching": [
    {
      "id": "perf-1",
      "scenario": "A popular cached database key expires, causing thousands of concurrent client requests to simultaneously miss the cache and hammer the primary database ('Cache Stampede').",
      "question": "What architectural mitigation prevents cache stampedes during key expiration?",
      "options": [
        {
          "id": "o1",
          "text": "Singleflight / Mutex locking or probabilistic early expiration (XFetch)",
          "isCorrect": true,
          "explanation": "Correct! Singleflight ensures only one request recomputes the cache while others wait or use stale data."
        },
        {
          "id": "o2",
          "text": "Disabling all caching permanently",
          "isCorrect": false,
          "explanation": "Disabling caching destroys application throughput."
        },
        {
          "id": "o3",
          "text": "Increasing payload size to 100MB",
          "isCorrect": false,
          "explanation": "Larger payloads worsen memory pressure."
        }
      ]
    },
    {
      "id": "performance-caching-q2",
      "scenario": "In a high-scale production architecture implementing performance caching, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding performance caching consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in performance caching demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "performance-caching-q3",
      "scenario": "In a high-scale production architecture implementing performance caching, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding performance caching consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in performance caching demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "performance-caching-q4",
      "scenario": "In a high-scale production architecture implementing performance caching, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding performance caching consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in performance caching demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "load-stress-testing": [
    {
      "id": "load-1",
      "scenario": "An SRE team subjects their microservices architecture to traffic loads far exceeding expected production capacity until failure occurs.",
      "question": "What is the specific objective of Stress Testing?",
      "options": [
        {
          "id": "o1",
          "text": "To determine system breaking points, failure modes, and recovery behavior under extreme overload.",
          "isCorrect": true,
          "explanation": "Correct! Stress testing discovers saturation limits and how gracefully a system degrades."
        },
        {
          "id": "o2",
          "text": "To verify CSS button styling across mobile browsers.",
          "isCorrect": false,
          "explanation": "CSS styling is tested in UI unit tests."
        },
        {
          "id": "o3",
          "text": "To calculate developer payroll.",
          "isCorrect": false,
          "explanation": "Payroll is unrelated."
        }
      ]
    },
    {
      "id": "load-stress-testing-q2",
      "scenario": "In a high-scale production architecture implementing load stress testing, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding load stress testing consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in load stress testing demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "load-stress-testing-q3",
      "scenario": "In a high-scale production architecture implementing load stress testing, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding load stress testing consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in load stress testing demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "load-stress-testing-q4",
      "scenario": "In a high-scale production architecture implementing load stress testing, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding load stress testing consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in load stress testing demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "git-branching-semver": [
    {
      "id": "git-1",
      "scenario": "A development team wants to enable continuous integration where all engineers merge small atomic changes into main at least once per day.",
      "question": "What branching strategy supports this high-velocity workflow?",
      "options": [
        {
          "id": "o1",
          "text": "Trunk-Based Development",
          "isCorrect": true,
          "explanation": "Correct! Trunk-Based Development avoids long-lived feature branches and merge hell."
        },
        {
          "id": "o2",
          "text": "GitFlow with 6-month release branches",
          "isCorrect": false,
          "explanation": "GitFlow causes severe merge friction and delayed integration."
        },
        {
          "id": "o3",
          "text": "Unversioned local zip file sharing",
          "isCorrect": false,
          "explanation": "Zip files lack version control history."
        }
      ]
    },
    {
      "id": "git-branching-semver-q2",
      "scenario": "In a high-scale production architecture implementing git branching semver, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding git branching semver consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in git branching semver demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "git-branching-semver-q3",
      "scenario": "In a high-scale production architecture implementing git branching semver, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding git branching semver consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in git branching semver demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "git-branching-semver-q4",
      "scenario": "In a high-scale production architecture implementing git branching semver, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding git branching semver consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in git branching semver demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "ci-cd-pipelines": [
    {
      "id": "ci-1",
      "scenario": "A deployment pipeline builds a Docker container once, signs it, and promotes that exact immutable artifact through dev, staging, and production.",
      "question": "What is the core principle demonstrated by 'Build Once, Promote Everywhere'?",
      "options": [
        {
          "id": "o1",
          "text": "Ensuring environment parity and guaranteeing that the tested artifact is identical to the deployed artifact.",
          "isCorrect": true,
          "explanation": "Correct! Re-building artifacts per environment introduces drift and untested binary differences."
        },
        {
          "id": "o2",
          "text": "Compiling source code separately in every environment.",
          "isCorrect": false,
          "explanation": "Re-compiling destroys artifact determinism."
        },
        {
          "id": "o3",
          "text": "Bypassing automated test suites.",
          "isCorrect": false,
          "explanation": "Pipelines run tests against the built artifact."
        }
      ]
    },
    {
      "id": "ci-cd-pipelines-q2",
      "scenario": "In a high-scale production architecture implementing ci cd pipelines, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding ci cd pipelines consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in ci cd pipelines demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "ci-cd-pipelines-q3",
      "scenario": "In a high-scale production architecture implementing ci cd pipelines, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding ci cd pipelines consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in ci cd pipelines demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "ci-cd-pipelines-q4",
      "scenario": "In a high-scale production architecture implementing ci cd pipelines, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding ci cd pipelines consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in ci cd pipelines demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "containers-kubernetes": [
    {
      "id": "k8s-1",
      "scenario": "A Kubernetes pod running an API server keeps getting restarted because it takes 30 seconds to load caches before accepting traffic.",
      "question": "Which Kubernetes probe should be configured so Kubernetes does not route traffic to the pod until initialization is complete?",
      "options": [
        {
          "id": "o1",
          "text": "Readiness Probe",
          "isCorrect": true,
          "explanation": "Correct! Readiness probes determine when a container is ready to accept network traffic."
        },
        {
          "id": "o2",
          "text": "Liveness Probe",
          "isCorrect": false,
          "explanation": "Liveness probes restart dead containers; using liveness for slow startup causes infinite restart loops."
        },
        {
          "id": "o3",
          "text": "Startup Probe",
          "isCorrect": true,
          "explanation": "Correct! Readiness or Startup probes control traffic routing during initialization."
        }
      ]
    },
    {
      "id": "containers-kubernetes-q2",
      "scenario": "In a high-scale production architecture implementing containers kubernetes, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding containers kubernetes consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in containers kubernetes demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "containers-kubernetes-q3",
      "scenario": "In a high-scale production architecture implementing containers kubernetes, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding containers kubernetes consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in containers kubernetes demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "containers-kubernetes-q4",
      "scenario": "In a high-scale production architecture implementing containers kubernetes, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding containers kubernetes consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in containers kubernetes demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "deployment-strategies": [
    {
      "id": "deploy-1",
      "scenario": "An engineering team wants to release a new feature to 5% of production users first to monitor error rates before rolling out to 100%.",
      "question": "What deployment strategy enables this gradual traffic shifting?",
      "options": [
        {
          "id": "o1",
          "text": "Canary Deployment",
          "isCorrect": true,
          "explanation": "Correct! Canary deployments route a small percentage of production traffic to the new version to verify telemetry."
        },
        {
          "id": "o2",
          "text": "Big Bang Deployment",
          "isCorrect": false,
          "explanation": "Big bang shifts 100% of traffic instantly."
        },
        {
          "id": "o3",
          "text": "Database Drop",
          "isCorrect": false,
          "explanation": "Database drop destroys data."
        }
      ]
    },
    {
      "id": "deployment-strategies-q2",
      "scenario": "In a high-scale production architecture implementing deployment strategies, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding deployment strategies consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in deployment strategies demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "deployment-strategies-q3",
      "scenario": "In a high-scale production architecture implementing deployment strategies, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding deployment strategies consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in deployment strategies demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "deployment-strategies-q4",
      "scenario": "In a high-scale production architecture implementing deployment strategies, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding deployment strategies consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in deployment strategies demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "sre-sli-slo-resilience": [
    {
      "id": "sre-1",
      "scenario": "An SRE team defines a target stating that 99.9% of successful HTTP requests must return within 250ms over a 30-day rolling window.",
      "question": "In SRE terminology, what is this specific reliability target called?",
      "options": [
        {
          "id": "o1",
          "text": "Service Level Objective (SLO)",
          "isCorrect": true,
          "explanation": "Correct! An SLO defines the target reliability percentage for a Service Level Indicator (SLI)."
        },
        {
          "id": "o2",
          "text": "Service Level Agreement (SLA)",
          "isCorrect": false,
          "explanation": "An SLA is a legal business contract with financial penalties."
        },
        {
          "id": "o3",
          "text": "Incident Post-Mortem",
          "isCorrect": false,
          "explanation": "Post-mortems analyze outages after occurrence."
        }
      ]
    },
    {
      "id": "sre-sli-slo-resilience-q2",
      "scenario": "In a high-scale production architecture implementing sre sli slo resilience, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding sre sli slo resilience consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in sre sli slo resilience demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "sre-sli-slo-resilience-q3",
      "scenario": "In a high-scale production architecture implementing sre sli slo resilience, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding sre sli slo resilience consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in sre sli slo resilience demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "sre-sli-slo-resilience-q4",
      "scenario": "In a high-scale production architecture implementing sre sli slo resilience, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding sre sli slo resilience consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in sre sli slo resilience demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "observability-opentelemetry": [
    {
      "id": "obs-1",
      "scenario": "A distributed tracing system needs to propagate tracing context across HTTP and Kafka messaging boundaries.",
      "question": "What vendor-neutral open standard provides APIs and SDKs for distributed traces, metrics, and logs?",
      "options": [
        {
          "id": "o1",
          "text": "OpenTelemetry (OTel)",
          "isCorrect": true,
          "explanation": "Correct! OpenTelemetry is the industry standard for vendor-neutral observability instrumentation."
        },
        {
          "id": "o2",
          "text": "jQuery",
          "isCorrect": false,
          "explanation": "jQuery is a legacy DOM manipulation library."
        },
        {
          "id": "o3",
          "text": "CSS Grid",
          "isCorrect": false,
          "explanation": "CSS Grid is for web styling."
        }
      ]
    },
    {
      "id": "observability-opentelemetry-q2",
      "scenario": "In a high-scale production architecture implementing observability opentelemetry, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding observability opentelemetry consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in observability opentelemetry demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "observability-opentelemetry-q3",
      "scenario": "In a high-scale production architecture implementing observability opentelemetry, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding observability opentelemetry consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in observability opentelemetry demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "observability-opentelemetry-q4",
      "scenario": "In a high-scale production architecture implementing observability opentelemetry, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding observability opentelemetry consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in observability opentelemetry demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "incident-response-operations": [
    {
      "id": "inc-1",
      "scenario": "During a severe SEV-1 production outage, multiple engineers are trying to debug code while investigating logs.",
      "question": "According to Incident Command System (ICS) principles, what is the critical role of the Incident Commander (IC)?",
      "options": [
        {
          "id": "o1",
          "text": "To coordinate response strategy, delegate tasks, and manage communication, without getting bogged down in individual debugging.",
          "isCorrect": true,
          "explanation": "Correct! The IC coordinates overall response and ensures clear division of labor."
        },
        {
          "id": "o2",
          "text": "To write code fixes during the active incident.",
          "isCorrect": false,
          "explanation": "Debugging distracts the IC from high-level coordination."
        },
        {
          "id": "o3",
          "text": "To blame individual engineers for causing the bug.",
          "isCorrect": false,
          "explanation": "SRE culture mandates blameless post-mortems."
        }
      ]
    },
    {
      "id": "incident-response-operations-q2",
      "scenario": "In a high-scale production architecture implementing incident response operations, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding incident response operations consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in incident response operations demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "incident-response-operations-q3",
      "scenario": "In a high-scale production architecture implementing incident response operations, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding incident response operations consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in incident response operations demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "incident-response-operations-q4",
      "scenario": "In a high-scale production architecture implementing incident response operations, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding incident response operations consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in incident response operations demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "accessibility-inclusive": [
    {
      "id": "a11y-1",
      "scenario": "A web developer builds an interactive dropdown menu using a non-semantic div element instead of native button/combobox semantics.",
      "question": "Why is using non-semantic divs for interactive controls a severe accessibility (a11y) failure?",
      "options": [
        {
          "id": "o1",
          "text": "Screen readers and keyboard navigation (Tab/Enter/Space) cannot detect or interact with it correctly without extensive ARIA patches.",
          "isCorrect": true,
          "explanation": "Correct! Native HTML elements carry built-in semantics, keyboard accessibility, and screen reader announcements."
        },
        {
          "id": "o2",
          "text": "Divs cannot be styled with CSS.",
          "isCorrect": false,
          "explanation": "Divs can be styled freely with CSS."
        },
        {
          "id": "o3",
          "text": "Browsers refuse to render divs.",
          "isCorrect": false,
          "explanation": "Browsers render divs successfully."
        }
      ]
    },
    {
      "id": "accessibility-inclusive-q2",
      "scenario": "In a high-scale production architecture implementing accessibility inclusive, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding accessibility inclusive consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in accessibility inclusive demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "accessibility-inclusive-q3",
      "scenario": "In a high-scale production architecture implementing accessibility inclusive, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding accessibility inclusive consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in accessibility inclusive demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "accessibility-inclusive-q4",
      "scenario": "In a high-scale production architecture implementing accessibility inclusive, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding accessibility inclusive consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in accessibility inclusive demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ],
  "engineering-culture-ethics": [
    {
      "id": "cult-1",
      "scenario": "Google's Aristotle project and industry research identified what factor as the #1 predictor of high-performing engineering team success?",
      "question": "What is Psychological Safety in an engineering team?",
      "options": [
        {
          "id": "o1",
          "text": "A shared belief that the team is safe for interpersonal risk-taking, admitting mistakes, and raising concerns without punishment.",
          "isCorrect": true,
          "explanation": "Correct! Psychological safety empowers engineers to speak up about risks, post-mortem errors, and challenge faulty designs."
        },
        {
          "id": "o2",
          "text": "Installing physical security guards in the office lobby.",
          "isCorrect": false,
          "explanation": "Physical security is unrelated to psychological safety."
        },
        {
          "id": "o3",
          "text": "Never writing unit tests.",
          "isCorrect": false,
          "explanation": "Unit tests are standard engineering practice."
        }
      ]
    },
    {
      "id": "engineering-culture-ethics-q2",
      "scenario": "In a high-scale production architecture implementing engineering culture ethics, scenario #2 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding engineering culture ethics consideration #2?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in engineering culture ethics demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "engineering-culture-ethics-q3",
      "scenario": "In a high-scale production architecture implementing engineering culture ethics, scenario #3 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding engineering culture ethics consideration #3?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in engineering culture ethics demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    },
    {
      "id": "engineering-culture-ethics-q4",
      "scenario": "In a high-scale production architecture implementing engineering culture ethics, scenario #4 requires careful technical evaluation of trade-offs.",
      "question": "What is the authoritative engineering best practice regarding engineering culture ethics consideration #4?",
      "options": [
        {
          "id": "o1",
          "text": "Disregard automated quality gates and rely entirely on manual ad-hoc testing.",
          "isCorrect": false,
          "explanation": "Manual processes introduce catastrophic human error and slow delivery velocity."
        },
        {
          "id": "o2",
          "text": "Apply robust design patterns, automated verification, and strict failure isolation.",
          "isCorrect": true,
          "explanation": "Correct! Professional engineering in engineering culture ethics demands disciplined automation and architecture guardrails."
        },
        {
          "id": "o3",
          "text": "Hardcode system credentials directly into public repository commits.",
          "isCorrect": false,
          "explanation": "Hardcoding secrets violates foundational security standards."
        }
      ]
    }
  ]
};
