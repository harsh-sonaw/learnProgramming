export interface SystemDesignQuizOption {
  id: string;
  text: string;
}

export interface SystemDesignQuestion {
  scenario: string;
  question: string;
  options: SystemDesignQuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface SystemDesignLessonGuide {
  summary: string;
  overview: string;
  takeaways: string[];
  industryExample: string;
  antiPatterns: string[];
  practice: string;
  question: SystemDesignQuestion;
}

export interface SystemDesignStage {
  title: string;
  description: string;
  topicIds: string[];
}

export const SYSTEM_DESIGN_STAGES: SystemDesignStage[] = [
  {
    title: 'Capacity & Traffic',
    description: 'Scale compute, route requests, cache hot data, and deliver content close to users.',
    topicIds: [
      'sd-vertical-horizontal-scaling',
      'sd-load-balancing',
      'sd-caching',
      'sd-cdn',
      'sd-rate-limiting',
    ],
  },
  {
    title: 'Data & Storage',
    description: 'Choose data models, partition and index datasets, and store specialized workloads.',
    topicIds: [
      'sd-database-sharding',
      'sd-sql-nosql',
      'sd-indexing',
      'sd-specialized-storage',
      'sd-bloom-filters',
    ],
  },
  {
    title: 'Distributed Systems',
    description: 'Reason about consistency, coordination, transactions, identity, and failure detection.',
    topicIds: [
      'sd-replication',
      'sd-cap-theorem',
      'sd-consistency-models',
      'sd-consistent-hashing',
      'sd-idempotency',
      'sd-distributed-transactions',
      'sd-coordination-consensus',
      'sd-health-checks',
    ],
  },
  {
    title: 'Services & Communication',
    description: 'Connect services and clients with APIs, proxies, queues, and event-driven designs.',
    topicIds: [
      'sd-message-queues',
      'sd-api-gateway',
      'sd-monolith-microservices',
      'sd-proxy',
      'sd-networking',
      'sd-data-events',
    ],
  },
  {
    title: 'Resilience & Operations',
    description: 'Keep services dependable, secure, observable, and ready for production incidents.',
    topicIds: ['sd-fault-tolerance', 'sd-security-observability'],
  },
];

export const SYSTEM_DESIGN_LESSONS: Record<string, SystemDesignLessonGuide> = {
  'sd-vertical-horizontal-scaling': {
    summary: 'Grow capacity by adding resources to one machine or adding more machines.',
    overview: 'Vertical scaling raises the capacity of a single node; horizontal scaling distributes work across multiple nodes. The right choice depends on workload shape, state ownership, failure isolation, and operating cost—not scale alone.',
    takeaways: ['Scale out when work can be partitioned and nodes can be kept stateless.', 'Plan for the coordination and operational cost that comes with more nodes.'],
    industryExample: 'Stateless web fleets scale behind a load balancer, while a primary database may scale vertically before read replicas or partitioning are needed.',
    antiPatterns: ['Scaling hardware without measuring the actual bottleneck.', 'Adding application nodes while storing sessions only in local memory.'],
    practice: 'Design a scaling path for a service that is CPU-bound at peak but also stores user sessions.',
    question: {
      scenario: 'A web service needs more request capacity, and any instance can handle any request when given the same shared data.',
      question: 'Which change most directly enables horizontal scaling?',
      options: [
        { id: 'a', text: 'Run additional stateless instances behind a load balancer.' },
        { id: 'b', text: 'Increase the memory of one instance and keep all sessions in its process.' },
        { id: 'c', text: 'Send every request to a single larger server.' },
      ],
      correctOptionId: 'a',
      explanation: 'Stateless instances can share incoming work. Local session state would make requests depend on a particular instance.',
    },
  },
  'sd-load-balancing': {
    summary: 'Distribute requests across healthy backends using a policy suited to the traffic.',
    overview: 'A load balancer accepts traffic and selects a backend using health, capacity, and routing policy. Layer 4 decisions use transport information; Layer 7 decisions can use application details such as host, path, or headers.',
    takeaways: ['Health checks must remove unhealthy backends quickly without flapping.', 'Choose routing based on request cost, connection behavior, and session needs.'],
    industryExample: 'An edge Layer 7 balancer can terminate TLS and route `/api` and `/media` traffic to different service pools.',
    antiPatterns: ['Sending traffic to instances based only on whether their process is running.', 'Using sticky sessions to hide state that should be shared or externalized.'],
    practice: 'Choose a balancing policy for a mix of short API calls and long-lived streaming connections.',
    question: {
      scenario: 'A service has several healthy replicas, but requests have very different processing times.',
      question: 'Which routing policy is most likely to avoid overloading a busy replica?',
      options: [
        { id: 'a', text: 'Always send requests to the first backend in the list.' },
        { id: 'b', text: 'Choose a backend using its active connection count or measured load.' },
        { id: 'c', text: 'Use round robin without health checks or capacity awareness.' },
      ],
      correctOptionId: 'b',
      explanation: 'Load-aware routing can account for uneven request durations; health checks are still needed to exclude failed nodes.',
    },
  },
  'sd-caching': {
    summary: 'Trade freshness and memory for lower latency and less load on backing systems.',
    overview: 'A cache keeps reusable data closer to a caller than its source of truth. Cache-aside, read-through, and write-through differ in who loads and updates the cache; expiration and invalidation determine how stale values are allowed to become.',
    takeaways: ['Define freshness and invalidation before choosing a cache policy.', 'Design for misses and cache outages so the backing store is not overwhelmed.'],
    industryExample: 'A product catalog can use cache-aside for popular read data while inventory checks remain strongly validated at checkout.',
    antiPatterns: ['Caching without a clear expiration or invalidation strategy.', 'Allowing a cold cache or synchronized expiry to overload the database.'],
    practice: 'Design a cache strategy for frequently read product details that change several times per day.',
    question: {
      scenario: 'A read-heavy application wants to cache database records, and the application can tolerate short-lived staleness.',
      question: 'In cache-aside, what normally happens after a cache miss?',
      options: [
        { id: 'a', text: 'The application reads the source, then stores the result in the cache.' },
        { id: 'b', text: 'The cache permanently rejects the key.' },
        { id: 'c', text: 'The database is bypassed and a random cached value is returned.' },
      ],
      correctOptionId: 'a',
      explanation: 'Cache-aside leaves cache population to the application: read the source on a miss, then populate the cache.',
    },
  },
  'sd-cdn': {
    summary: 'Serve cacheable content from edge locations closer to users.',
    overview: 'A content delivery network places copies of content at points of presence around the world. Cache keys, origin rules, TTLs, and purge behavior determine whether a user receives a fast local response or a fresh origin response.',
    takeaways: ['Make cacheability explicit with correct headers and cache keys.', 'Protect the origin from miss storms and invalidation bursts.'],
    industryExample: 'A media service can deliver versioned static assets from edge caches while keeping authenticated API responses private.',
    antiPatterns: ['Caching personalized responses under a shared cache key.', 'Changing origin content without a versioning or purge strategy.'],
    practice: 'Define edge caching rules for versioned images, HTML pages, and authenticated account data.',
    question: {
      scenario: 'A global application serves immutable, versioned JavaScript files to users in many regions.',
      question: 'What is the primary benefit of serving these files from a CDN?',
      options: [
        { id: 'a', text: 'It makes every write to the origin strongly consistent.' },
        { id: 'b', text: 'It reduces user latency and origin traffic by serving cached copies near users.' },
        { id: 'c', text: 'It removes the need to set cache headers or manage content versions.' },
      ],
      correctOptionId: 'b',
      explanation: 'Edge locations shorten the delivery path and serve cache hits without contacting the origin.',
    },
  },
  'sd-database-sharding': {
    summary: 'Partition a large dataset across independent database nodes.',
    overview: 'Sharding divides records among multiple database partitions, often by range, hash, or a lookup directory. It raises write and storage capacity but makes key selection, resharding, cross-shard queries, and transactions more complex.',
    takeaways: ['Choose a shard key that distributes load and aligns with common access patterns.', 'Plan for hotspots, rebalancing, and operations that span partitions.'],
    industryExample: 'A multi-tenant system may hash tenant identifiers across shards, while large tenants need dedicated placement to avoid hotspots.',
    antiPatterns: ['Using a monotonically increasing key that directs new writes to one shard.', 'Adding shards before understanding index and query bottlenecks.'],
    practice: 'Pick and defend a shard key for a multi-tenant event store with tenant-scoped reads.',
    question: {
      scenario: 'A sharded database receives most new writes for records whose IDs increase over time.',
      question: 'What is a likely risk of range-sharding directly on this increasing ID?',
      options: [
        { id: 'a', text: 'All historical records disappear from the database.' },
        { id: 'b', text: 'The newest range can become a write hotspot.' },
        { id: 'c', text: 'Reads become strongly consistent across all shards automatically.' },
      ],
      correctOptionId: 'b',
      explanation: 'New IDs cluster in the newest range, concentrating writes on the shard that owns that range.',
    },
  },
  'sd-replication': {
    summary: 'Maintain copies of data to improve availability, read capacity, or geographic reach.',
    overview: 'Replication copies data between nodes using leader-follower, multi-leader, or leaderless arrangements. Synchronous replication can strengthen acknowledgement guarantees but adds latency; asynchronous replication can lag and produce stale reads.',
    takeaways: ['State the consistency guarantees for reads and acknowledged writes.', 'Treat failover, replication lag, and split brain as normal design cases.'],
    industryExample: 'A primary database may replicate asynchronously to regional read replicas, while critical writes wait for a quorum.',
    antiPatterns: ['Assuming a successful asynchronous write is already visible on every replica.', 'Promoting a stale replica without reconciling divergent writes.'],
    practice: 'Specify read-after-write behavior for a user profile replicated across regions.',
    question: {
      scenario: 'A client writes to a leader and immediately reads from an asynchronous follower.',
      question: 'What behavior should the client be prepared for?',
      options: [
        { id: 'a', text: 'The follower may return the previous value because replication can lag.' },
        { id: 'b', text: 'The follower must return the new value before the write is acknowledged.' },
        { id: 'c', text: 'Replication guarantees no network delay between the nodes.' },
      ],
      correctOptionId: 'a',
      explanation: 'Asynchronous followers can temporarily lag behind the leader, so immediate reads may be stale.',
    },
  },
  'sd-cap-theorem': {
    summary: 'Understand the consistency and availability trade-off during a network partition.',
    overview: 'CAP describes what a distributed data system can guarantee when a network partition prevents nodes from coordinating. During a partition, a system must choose whether to reject or delay some operations to preserve consistency, or serve them and risk divergent results.',
    takeaways: ['Partition tolerance is not optional in a distributed network.', 'CAP choices describe behavior during partitions, not a permanent C-versus-A label.'],
    industryExample: 'A payment ledger may reject writes without quorum, while a social feed may accept regional writes and reconcile later.',
    antiPatterns: ['Claiming a system can guarantee both strong consistency and availability during every partition.', 'Treating CAP as a simple database-vendor ranking.'],
    practice: 'Choose partition behavior for a payment ledger and for a user reaction counter, and explain the difference.',
    question: {
      scenario: 'A network partition separates replicas that cannot coordinate, and the product requires linearizable account balances.',
      question: 'What must the system do with requests it cannot safely coordinate?',
      options: [
        { id: 'a', text: 'Reject or delay them rather than risk conflicting balance updates.' },
        { id: 'b', text: 'Accept every write independently and promise they are immediately consistent.' },
        { id: 'c', text: 'Ignore the partition because replicas always share memory.' },
      ],
      correctOptionId: 'a',
      explanation: 'Preserving strong consistency during a partition can require sacrificing availability for operations that lack coordination.',
    },
  },
  'sd-consistency-models': {
    summary: 'Specify how quickly and in what order replicas expose updates.',
    overview: 'Consistency models define what values clients may observe after concurrent or recent writes. Linearizability offers a single real-time order; eventual consistency allows replicas to converge later, with intermediate guarantees such as causal or read-your-writes consistency.',
    takeaways: ['Pick the weakest model that still satisfies the product’s correctness needs.', 'Make replica lag and client-visible guarantees explicit in API behavior.'],
    industryExample: 'A shopping cart can offer read-your-writes behavior while an analytics dashboard tolerates eventual consistency.',
    antiPatterns: ['Calling a system “eventually consistent” without defining convergence or conflict handling.', 'Reading from replicas without accounting for user-facing stale reads.'],
    practice: 'Choose a consistency model for a collaborative document and for a reporting dashboard.',
    question: {
      scenario: 'After updating their profile, a user must see their own change on subsequent reads, even if other replicas lag.',
      question: 'Which guarantee directly addresses this user experience?',
      options: [
        { id: 'a', text: 'Read-your-writes consistency' },
        { id: 'b', text: 'At-most-once message delivery' },
        { id: 'c', text: 'Round-robin request routing' },
      ],
      correctOptionId: 'a',
      explanation: 'Read-your-writes ensures a client observes its own successful updates on subsequent reads.',
    },
  },
  'sd-bloom-filters': {
    summary: 'Use a compact probabilistic structure to quickly rule out absent keys.',
    overview: 'A Bloom filter uses a bit array and multiple hash functions to test set membership. It can return false positives but not false negatives for inserted elements, making it useful as a cheap pre-check before slower storage access.',
    takeaways: ['A positive result means “possibly present”; verify against the source.', 'Size the filter for the expected item count and acceptable false-positive rate.'],
    industryExample: 'An LSM-tree database checks a Bloom filter to avoid reading SSTables that definitely do not contain a key.',
    antiPatterns: ['Treating a positive Bloom-filter result as proof that a record exists.', 'Using an undersized filter and causing excessive false positives.'],
    practice: 'Explain where a Bloom filter can reduce disk reads in a key-value store.',
    question: {
      scenario: 'A Bloom filter says that a queried key may be present.',
      question: 'What is the correct interpretation?',
      options: [
        { id: 'a', text: 'The key is definitely present and can be returned without checking storage.' },
        { id: 'b', text: 'The key may be present, so the authoritative store must still be checked.' },
        { id: 'c', text: 'The key is definitely absent.' },
      ],
      correctOptionId: 'b',
      explanation: 'Bloom filters can have false positives; a positive result only means the key might exist.',
    },
  },
  'sd-message-queues': {
    summary: 'Buffer work between producers and consumers for asynchronous processing.',
    overview: 'Queues decouple request handling from downstream work and absorb bursts. Delivery semantics, ordering, retries, acknowledgements, partitioning, and dead-letter handling determine what happens when workers fail or process messages slowly.',
    takeaways: ['Assume at-least-once delivery can produce duplicates and make handlers idempotent.', 'Bound retries and provide a path for inspecting poison messages.'],
    industryExample: 'An order API can persist an order quickly and publish fulfillment and notification work to separate consumer groups.',
    antiPatterns: ['Acknowledging a message before its side effect is safely committed.', 'Retrying poison messages forever and blocking useful work.'],
    practice: 'Design a retry and dead-letter policy for a consumer that occasionally receives invalid events.',
    question: {
      scenario: 'A worker may crash after committing its database change but before acknowledging the queue message.',
      question: 'What should the consumer design assume?',
      options: [
        { id: 'a', text: 'The message may be delivered again, so processing should be idempotent.' },
        { id: 'b', text: 'The queue can prove the side effect never happened.' },
        { id: 'c', text: 'The message will be discarded before any retry.' },
      ],
      correctOptionId: 'a',
      explanation: 'At-least-once delivery can redeliver after an acknowledgement gap; idempotent handlers make duplicates safe.',
    },
  },
  'sd-rate-limiting': {
    summary: 'Bound request rates to protect services and fairly allocate capacity.',
    overview: 'Rate limiters enforce a request budget across a time interval. Fixed windows are simple but can burst at boundaries; token and leaky buckets allow controlled bursts, while distributed enforcement must coordinate counters safely.',
    takeaways: ['Select a limit scope and algorithm that match the fairness and burst requirements.', 'Return clear retry guidance and avoid making the limiter a new single point of failure.'],
    industryExample: 'An API gateway can apply per-account token buckets and return HTTP 429 with a Retry-After value when exhausted.',
    antiPatterns: ['Using one global limit that lets one customer consume everyone’s quota.', 'Resetting fixed-window counters at boundaries that permit double-sized bursts.'],
    practice: 'Set a fair request budget for authenticated API customers while permitting brief bursts.',
    question: {
      scenario: 'An API should allow short bursts but cap the average request rate over time.',
      question: 'Which algorithm naturally models a refillable burst allowance?',
      options: [
        { id: 'a', text: 'Token bucket' },
        { id: 'b', text: 'Unbounded request counter' },
        { id: 'c', text: 'Round-robin load balancing' },
      ],
      correctOptionId: 'a',
      explanation: 'A token bucket accumulates tokens at a configured rate and spends them on requests, allowing bounded bursts.',
    },
  },
  'sd-api-gateway': {
    summary: 'Provide a controlled entry point for routing, auth, limits, and API composition.',
    overview: 'An API gateway centralizes cross-cutting edge concerns and routes client requests to internal services. It can translate protocols and aggregate responses, but should not become the home for domain rules that belong to service owners.',
    takeaways: ['Keep gateway policies focused on edge concerns and avoid a business-logic monolith.', 'Design timeouts and failure behavior for every downstream dependency.'],
    industryExample: 'A mobile BFF can combine profile and notification data into one response while services retain ownership of their domains.',
    antiPatterns: ['Turning the gateway into a shared database-backed application.', 'Retrying non-idempotent operations without safeguards.'],
    practice: 'Define which concerns belong at the gateway and which remain inside an order service.',
    question: {
      scenario: 'Several clients need authentication, request routing, and rate limits before requests reach internal APIs.',
      question: 'Which component is a natural place for these shared edge concerns?',
      options: [
        { id: 'a', text: 'An API gateway, while domain decisions remain in their owning services.' },
        { id: 'b', text: 'A client-side cache that every user can bypass.' },
        { id: 'c', text: 'A queue consumer that runs after the API response.' },
      ],
      correctOptionId: 'a',
      explanation: 'Gateways commonly enforce shared edge policies; domain logic should stay with the services that own it.',
    },
  },
  'sd-monolith-microservices': {
    summary: 'Balance deployment independence against distributed-system complexity.',
    overview: 'A modular monolith deploys one application while keeping boundaries inside a single process. Microservices add independently deployable units and network boundaries, which can help autonomous teams but require observability, resilience, and data ownership discipline.',
    takeaways: ['Start from domain boundaries and team needs, not a target service count.', 'A service boundary creates operational and failure-handling work.'],
    industryExample: 'A product team may first split a well-bounded billing module when independent scaling or release cadence justifies the network boundary.',
    antiPatterns: ['Splitting a monolith into tightly coupled services that must deploy together.', 'Sharing one database schema across services without clear ownership.'],
    practice: 'Decide whether a growing application should remain a modular monolith or extract one service.',
    question: {
      scenario: 'A small team is building a new product with one codebase and no independent scaling needs.',
      question: 'What is usually the lower-complexity starting point?',
      options: [
        { id: 'a', text: 'A modular monolith with clear internal boundaries.' },
        { id: 'b', text: 'Many tiny services with synchronous calls for every function.' },
        { id: 'c', text: 'A separate database and deployment for every table.' },
      ],
      correctOptionId: 'a',
      explanation: 'A modular monolith preserves clear boundaries without introducing distributed operations before they are needed.',
    },
  },
  'sd-sql-nosql': {
    summary: 'Choose a data model based on invariants, query patterns, and operational needs.',
    overview: 'Relational and NoSQL databases make different trade-offs around schema, transactions, query flexibility, and scaling. Compare concrete access patterns and consistency requirements rather than treating either category as universally faster.',
    takeaways: ['Model the data around the queries and invariants the product must support.', 'Include operational maturity, backup, and transaction needs in the decision.'],
    industryExample: 'A payment ledger often benefits from relational constraints and transactions, while a flexible event catalog may use a document store.',
    antiPatterns: ['Choosing NoSQL solely to avoid schema design.', 'Using a relational database without indexes or query plans for critical access patterns.'],
    practice: 'Compare database options for a payment ledger and a flexible product catalog.',
    question: {
      scenario: 'A payment workflow must atomically record a debit and credit and enforce relational constraints.',
      question: 'Which database capability is especially important?',
      options: [
        { id: 'a', text: 'ACID transactions and constraint enforcement.' },
        { id: 'b', text: 'A schema-free document for every write, regardless of consistency.' },
        { id: 'c', text: 'A cache with no durable source of truth.' },
      ],
      correctOptionId: 'a',
      explanation: 'Atomic transactions and constraints help preserve ledger invariants across related updates.',
    },
  },
  'sd-indexing': {
    summary: 'Speed up selected queries by maintaining extra structures alongside stored data.',
    overview: 'Indexes trade storage and write work for faster reads along chosen access paths. B-trees support ordered and range access; LSM-trees optimize write-heavy workloads by buffering and merging data, with different read and compaction costs.',
    takeaways: ['Index the queries that matter and verify plans with representative data.', 'Account for write amplification, storage, and index maintenance.'],
    industryExample: 'A composite index on `(tenant_id, created_at)` can support a tenant-scoped feed sorted by time.',
    antiPatterns: ['Adding many overlapping indexes without measuring write and storage cost.', 'Expecting a composite index to help queries that skip its leading columns.'],
    practice: 'Design an index for a query that lists recent orders for one customer.',
    question: {
      scenario: 'A composite B-tree index is ordered by `(tenant_id, created_at)`.',
      question: 'Which query is most directly aligned with its leading key?',
      options: [
        { id: 'a', text: 'Filter by tenant_id and sort or range-filter by created_at.' },
        { id: 'b', text: 'Filter only by an unrelated product_name column.' },
        { id: 'c', text: 'Read every table without a predicate.' },
      ],
      correctOptionId: 'a',
      explanation: 'The index’s leading tenant key narrows rows first, and created_at can then support ordering or range access.',
    },
  },
  'sd-proxy': {
    summary: 'Place an intermediary between clients and servers to control traffic flow.',
    overview: 'A forward proxy represents clients to external services; a reverse proxy represents services to clients. Reverse proxies commonly handle TLS termination, routing, compression, and load balancing, while forward proxies support controlled outbound access.',
    takeaways: ['Be explicit about which side the proxy represents and where trust changes.', 'Preserve client identity safely when forwarding headers.'],
    industryExample: 'A reverse proxy can terminate TLS at the edge and forward authenticated requests to an internal service pool.',
    antiPatterns: ['Trusting client-supplied forwarding headers from outside the trusted proxy.', 'Exposing internal services directly and bypassing edge policy.'],
    practice: 'Draw the trust boundaries for clients, a reverse proxy, and two internal services.',
    question: {
      scenario: 'A server-side intermediary receives public web requests and forwards them to private application servers.',
      question: 'What kind of proxy is this?',
      options: [
        { id: 'a', text: 'Reverse proxy' },
        { id: 'b', text: 'Forward proxy' },
        { id: 'c', text: 'Database replica' },
      ],
      correctOptionId: 'a',
      explanation: 'A reverse proxy represents the servers to clients and forwards incoming requests to backend services.',
    },
  },
  'sd-health-checks': {
    summary: 'Detect whether a process is alive, ready for traffic, or still starting.',
    overview: 'Health checks help orchestrators and load balancers react to node state. Liveness indicates whether a process should be restarted; readiness indicates whether it should receive traffic; startup checks protect slow initialization from premature failure decisions.',
    takeaways: ['Keep liveness checks independent of transient downstream outages.', 'Use readiness to drain instances before shutdown or during warm-up.'],
    industryExample: 'A Kubernetes service routes traffic only to ready pods while restarting containers that fail liveness checks.',
    antiPatterns: ['Restarting every instance because a shared database is briefly unavailable.', 'Marking a process ready before it can safely serve requests.'],
    practice: 'Define liveness, readiness, and startup checks for an API that warms a local index.',
    question: {
      scenario: 'A service process is alive, but it is still loading required configuration and cannot safely serve requests.',
      question: 'Which probe should keep it out of the traffic pool during initialization?',
      options: [
        { id: 'a', text: 'Readiness check' },
        { id: 'b', text: 'A client-side DNS cache' },
        { id: 'c', text: 'A database write quorum' },
      ],
      correctOptionId: 'a',
      explanation: 'Readiness indicates whether the instance can serve traffic now, separately from whether the process is alive.',
    },
  },
  'sd-consistent-hashing': {
    summary: 'Map keys to nodes while limiting remapping when the node set changes.',
    overview: 'Consistent hashing places both nodes and keys on a hash ring. When membership changes, most keys remain assigned to the same node; virtual nodes can smooth uneven distribution, and bounded-load variants can constrain hotspots.',
    takeaways: ['Measure key skew; even hash distribution does not guarantee even work.', 'Use virtual nodes or explicit load bounds when node ownership is uneven.'],
    industryExample: 'A distributed cache can use a hash ring so adding a cache node moves only a fraction of keys.',
    antiPatterns: ['Assuming the ring eliminates hot keys or uneven request costs.', 'Rehashing all keys on every membership change.'],
    practice: 'Explain how adding one cache node changes key ownership under a hash ring.',
    question: {
      scenario: 'A distributed cache adds one node and wants to avoid moving every key.',
      question: 'What is a key property of consistent hashing?',
      options: [
        { id: 'a', text: 'Only a subset of keys need to be remapped when membership changes.' },
        { id: 'b', text: 'Every key is replicated synchronously to every node.' },
        { id: 'c', text: 'The system no longer needs to handle hot keys.' },
      ],
      correctOptionId: 'a',
      explanation: 'Consistent hashing limits remapping after membership changes; it does not itself solve replication or hot-key load.',
    },
  },
  'sd-idempotency': {
    summary: 'Make safe retries produce the same effect as one successful request.',
    overview: 'An idempotent operation can be repeated without multiplying its effect. APIs often use caller-provided idempotency keys and durable result records so a retry after a timeout returns the original outcome instead of repeating a charge.',
    takeaways: ['Scope keys to the caller and operation, and retain them long enough for retries.', 'Store the result atomically with the side effect or use a reliable workflow.'],
    industryExample: 'A payment endpoint stores a unique request key with the charge result and returns that result for duplicate submissions.',
    antiPatterns: ['Generating a new idempotency key for every retry.', 'Checking a key and applying the side effect in separate, race-prone steps.'],
    practice: 'Design the persistence and concurrency behavior for idempotent payment requests.',
    question: {
      scenario: 'A payment was charged, but the client timed out before receiving the response and retries the request.',
      question: 'How should an idempotency key help?',
      options: [
        { id: 'a', text: 'Return the previously recorded result without charging again.' },
        { id: 'b', text: 'Create a new charge for every HTTP attempt.' },
        { id: 'c', text: 'Disable all network retries permanently.' },
      ],
      correctOptionId: 'a',
      explanation: 'The server uses the same key to recognize the retry and return the original result rather than repeat the side effect.',
    },
  },
  'sd-distributed-transactions': {
    summary: 'Coordinate changes across services while planning for partial failure.',
    overview: 'Distributed transactions span independent resources or services. Two-phase commit coordinates prepare and commit with blocking trade-offs; sagas split a workflow into local transactions and compensating actions; the outbox pattern helps publish committed changes reliably.',
    takeaways: ['Choose explicit recovery behavior for every step that can partially succeed.', 'Use an outbox or equivalent to avoid losing events between database commits and publication.'],
    industryExample: 'An order workflow can reserve inventory, authorize payment, and compensate by releasing inventory if payment fails.',
    antiPatterns: ['Assuming one database transaction can atomically cover unrelated services.', 'Publishing an event before the local state change is committed.'],
    practice: 'Map the forward and compensating steps for an order that reserves inventory and charges payment.',
    question: {
      scenario: 'An order workflow spans inventory and payment services, each with its own database.',
      question: 'Which approach commonly handles partial failures without one global database transaction?',
      options: [
        { id: 'a', text: 'A saga with local transactions and compensating actions.' },
        { id: 'b', text: 'A browser cache shared between both databases.' },
        { id: 'c', text: 'An unbounded retry that repeats every completed step.' },
      ],
      correctOptionId: 'a',
      explanation: 'A saga coordinates service-local transactions and defines compensating actions for failures along the workflow.',
    },
  },
  'sd-networking': {
    summary: 'Choose protocols and communication patterns for latency, reliability, and interaction shape.',
    overview: 'System communication depends on DNS, transport behavior, protocol semantics, and connection lifecycle. HTTP/2 multiplexes streams over TCP, HTTP/3 uses QUIC over UDP, and WebSockets or server-sent events support different real-time delivery needs.',
    takeaways: ['Match protocol to interaction and delivery requirements, not fashion.', 'Include DNS, timeout, congestion, and connection behavior in failure analysis.'],
    industryExample: 'A browser app may use HTTP APIs for commands and server-sent events for one-way live updates.',
    antiPatterns: ['Treating a successful DNS lookup as proof the service is healthy.', 'Using long-lived connections without limits, heartbeats, and reconnect behavior.'],
    practice: 'Choose between polling, server-sent events, and WebSockets for a live status dashboard.',
    question: {
      scenario: 'A browser needs a continuous stream of server-to-client updates, but clients do not need to send messages on the same connection.',
      question: 'Which communication option is a natural fit?',
      options: [
        { id: 'a', text: 'Server-sent events' },
        { id: 'b', text: 'A one-time DNS lookup' },
        { id: 'c', text: 'A database index rebuild' },
      ],
      correctOptionId: 'a',
      explanation: 'Server-sent events provide a persistent one-way stream from server to browser.',
    },
  },
  'sd-fault-tolerance': {
    summary: 'Limit the impact of failures and recover without cascading outages.',
    overview: 'Resilience patterns include timeouts, bounded retries with jitter, circuit breakers, bulkheads, load shedding, and graceful degradation. These controls protect capacity and isolate failures, but they must be tuned to the request’s deadline and downstream behavior.',
    takeaways: ['Use timeouts and retry budgets so callers do not amplify an outage.', 'Isolate resources to prevent one failing dependency from consuming all capacity.'],
    industryExample: 'A recommendation dependency can be isolated behind a short timeout so checkout continues with a fallback when it is unavailable.',
    antiPatterns: ['Retrying every failure immediately with no limit or jitter.', 'Sharing one thread pool across critical and best-effort dependencies.'],
    practice: 'Design timeout, retry, and fallback behavior for an optional recommendation service.',
    question: {
      scenario: 'A downstream dependency is failing, and callers are retrying every request immediately.',
      question: 'Which combination best reduces a retry storm?',
      options: [
        { id: 'a', text: 'Bounded retries with exponential backoff and jitter.' },
        { id: 'b', text: 'Infinite immediate retries from every caller.' },
        { id: 'c', text: 'Remove all request timeouts.' },
      ],
      correctOptionId: 'a',
      explanation: 'Bounded backoff and jitter spread retries over time and limit the extra load placed on an unhealthy dependency.',
    },
  },
  'sd-coordination-consensus': {
    summary: 'Agree on shared state or leadership despite delays and node failures.',
    overview: 'Consensus protocols help nodes agree on a value or replicated log under defined failure assumptions. Leader election, fencing tokens, and quorum rules protect shared coordination; distributed locks alone are unsafe if stale owners can continue acting.',
    takeaways: ['Use a proven consensus implementation rather than inventing election logic.', 'Fence stale lock holders at the resource that accepts writes.'],
    industryExample: 'A replicated metadata service can use Raft to elect a leader and commit configuration changes through a quorum.',
    antiPatterns: ['Treating a lease expiration as proof that an old process has stopped.', 'Using a distributed lock without fencing or ownership validation.'],
    practice: 'Describe how a fencing token prevents an expired lock holder from writing stale data.',
    question: {
      scenario: 'A process pauses past its lock lease, another process acquires the lock, and the first process resumes.',
      question: 'What prevents the stale process from overwriting newer state?',
      options: [
        { id: 'a', text: 'A monotonically increasing fencing token checked by the protected resource.' },
        { id: 'b', text: 'Assuming process pauses never happen.' },
        { id: 'c', text: 'A longer client-side animation delay.' },
      ],
      correctOptionId: 'a',
      explanation: 'The resource rejects operations carrying an older fencing token, even if the stale holder resumes.',
    },
  },
  'sd-specialized-storage': {
    summary: 'Match storage engines to object, search, time-series, and spatial access patterns.',
    overview: 'Specialized storage systems optimize for different data shapes and query workloads. Object stores scale for large blobs, search engines build inverted indexes, time-series databases optimize timestamped data, and spatial indexes organize geometry for nearby or range queries.',
    takeaways: ['Choose storage around query patterns, retention, and consistency needs.', 'Plan data lifecycle and reindexing before datasets become large.'],
    industryExample: 'An observability platform can keep raw logs in object storage, searchable fields in an index, and metrics in time-series storage.',
    antiPatterns: ['Using a search index as the only source of truth for transactional records.', 'Keeping high-volume time-series data forever at full resolution.'],
    practice: 'Assign storage systems for user uploads, full-text search, and high-volume metrics.',
    question: {
      scenario: 'A product needs to retain millions of large user-uploaded videos at low cost.',
      question: 'Which storage type is designed for durable, large unstructured objects?',
      options: [
        { id: 'a', text: 'Object storage' },
        { id: 'b', text: 'A Bloom filter' },
        { id: 'c', text: 'A relational secondary index' },
      ],
      correctOptionId: 'a',
      explanation: 'Object storage is designed to store and retrieve large unstructured objects durably and economically.',
    },
  },
  'sd-data-events': {
    summary: 'Represent changes as events and separate write models from read models.',
    overview: 'Event-driven architectures publish facts to downstream consumers. Event sourcing stores the event history as the source of state; CQRS separates command and query models. These patterns support auditability and independent read paths but introduce replay, ordering, and schema-evolution work.',
    takeaways: ['Distinguish event notification from event-carried state and domain event history.', 'Make consumers tolerant of duplicates, delays, and schema evolution.'],
    industryExample: 'An order service can publish order events for fulfillment and analytics while a read model builds a customer order history.',
    antiPatterns: ['Treating every integration message as a permanent event-sourced record.', 'Assuming event consumers process messages exactly once and in global order.'],
    practice: 'Design an event contract and consumer behavior for order status changes.',
    question: {
      scenario: 'Several services need to react independently when an order is placed.',
      question: 'What is a core benefit of publishing an order event?',
      options: [
        { id: 'a', text: 'Consumers can react asynchronously without the order service calling each one directly.' },
        { id: 'b', text: 'All consumers share one atomic transaction across every database.' },
        { id: 'c', text: 'Events eliminate the need for retries or schema versioning.' },
      ],
      correctOptionId: 'a',
      explanation: 'Events decouple producers from consumers, though delivery, retry, and schema compatibility still need design.',
    },
  },
  'sd-security-observability': {
    summary: 'Protect system boundaries and make production behavior diagnosable.',
    overview: 'Security architecture uses identity, least privilege, encryption, and trust boundaries to limit abuse. Observability combines logs, metrics, and traces with service-level indicators so teams can detect user-impacting failures and connect symptoms to causes.',
    takeaways: ['Apply authorization at the resource boundary and protect secrets throughout their lifecycle.', 'Instrument user-facing SLOs and correlate traces without leaking sensitive data.'],
    industryExample: 'A service mesh can enforce mutual TLS between services while distributed traces connect a slow request across those services.',
    antiPatterns: ['Logging credentials or personal data in plaintext.', 'Collecting telemetry without actionable SLOs, alert thresholds, or ownership.'],
    practice: 'Define security controls and three useful SLIs for a public account API.',
    question: {
      scenario: 'A team wants to find which service caused a single cross-service request to exceed its latency objective.',
      question: 'Which telemetry signal is most useful for following that request across services?',
      options: [
        { id: 'a', text: 'A distributed trace with correlated spans.' },
        { id: 'b', text: 'A single aggregate CPU percentage with no service labels.' },
        { id: 'c', text: 'A password stored in application logs.' },
      ],
      correctOptionId: 'a',
      explanation: 'Distributed traces connect timed spans across service boundaries and reveal where the request spent time.',
    },
  },
};
