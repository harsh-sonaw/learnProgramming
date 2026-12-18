export interface SystemDesignSubtopic {
  title: string;
  youtubeUrl: string;
}

export interface SystemDesignTopic {
  id: string;
  number: number;
  title: string;
  youtubeUrl: string;
  subtopics: SystemDesignSubtopic[];
}

export const SYSTEM_DESIGN_TOPICS: SystemDesignTopic[] = [
  { id: 'sd-vertical-horizontal-scaling', number: 1, title: 'Vertical vs. Horizontal Scaling', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=9977s', subtopics: [
    { title: 'Hardware limits of scaling up (CPU, RAM, disk I/O) vs. scaling out', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=10154s' },
    { title: 'Stateless vs. stateful service design', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=3528s' },
    { title: 'Auto-scaling policies (reactive vs. predictive)', youtubeUrl: 'https://www.youtube.com/watch?v=dq3kuywIALY&t=251s' },
    { title: 'Cost, operational complexity, and single point of failure trade-offs', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=10468s' },
  ] },
  { id: 'sd-load-balancing', number: 2, title: 'Load Balancing', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=14881s', subtopics: [
    { title: 'L4 (TCP) vs. L7 (HTTP) load balancing', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=15789s' },
    { title: 'Round Robin, Weighted Round Robin, Least Connections, and IP Hash', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=15320s' },
    { title: 'SSL/TLS termination and sticky sessions', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=15789s' },
    { title: 'Active-Active vs. Active-Passive setups', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=16334s' },
  ] },
  { id: 'sd-caching', number: 3, title: 'Caching', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=12205s', subtopics: [
    { title: 'Cache-Aside, Read-Through, Write-Through, and Write-Behind', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=12849s' },
    { title: 'LRU, LFU, FIFO, and TTL eviction policies', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=13185s' },
    { title: 'Cache invalidation strategies', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=13611s' },
    { title: 'Stampede, penetration, and avalanche failure modes', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=14184s' },
  ] },
  { id: 'sd-cdn', number: 4, title: 'CDN', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=16958s', subtopics: [
    { title: 'Edge servers and Points of Presence', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=17116s' },
    { title: 'Pull-based vs. Push-based CDNs', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=17562s' },
    { title: 'Static asset caching vs. dynamic acceleration', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=17287s' },
    { title: 'Cache-Control headers, TTL, and cache purging', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=17708s' },
  ] },
  { id: 'sd-database-sharding', number: 5, title: 'Database Sharding', youtubeUrl: 'https://www.youtube.com/watch?v=L521gizea4s', subtopics: [
    { title: 'Horizontal vs. vertical partitioning', youtubeUrl: 'https://www.youtube.com/watch?v=L521gizea4s&t=215s' },
    { title: 'Range-based, hash-based, and directory-based sharding', youtubeUrl: 'https://www.youtube.com/watch?v=L521gizea4s&t=215s' },
    { title: 'Shard key selection and hotspot prevention', youtubeUrl: 'https://www.youtube.com/watch?v=L521gizea4s&t=964s' },
    { title: 'Resharding, rebalancing, and cross-shard joins', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=9573s' },
  ] },
  { id: 'sd-replication', number: 6, title: 'Replication', youtubeUrl: 'https://www.youtube.com/watch?v=pGR42I_pY6c', subtopics: [
    { title: 'Leader-Follower, Multi-Leader, and Leaderless topologies', youtubeUrl: 'https://www.youtube.com/watch?v=pGR42I_pY6c' },
    { title: 'Synchronous, asynchronous, and semi-synchronous replication', youtubeUrl: 'https://www.youtube.com/watch?v=cEWBC3a33ds' },
    { title: 'Replication lag and read-after-write anomalies', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=8970s' },
    { title: 'Automated failover and split-brain scenarios', youtubeUrl: 'https://www.youtube.com/watch?v=uXEYuDwm7e4' },
  ] },
  { id: 'sd-cap-theorem', number: 7, title: 'CAP Theorem', youtubeUrl: 'https://www.youtube.com/watch?v=k-Yaq8AHlFA', subtopics: [
    { title: 'Consistency, Availability, and Partition Tolerance', youtubeUrl: 'https://www.youtube.com/watch?v=k-Yaq8AHlFA' },
    { title: 'Network partitions and CP vs. AP systems', youtubeUrl: 'https://www.youtube.com/watch?v=k-Yaq8AHlFA' },
    { title: 'HBase, MongoDB, Cassandra, and DynamoDB classifications', youtubeUrl: 'https://www.youtube.com/watch?v=6GebEqt6Ynk' },
    { title: 'PACELC latency vs. consistency trade-offs', youtubeUrl: 'https://www.youtube.com/watch?v=yLp0crdThzQ&t=1359s' },
  ] },
  { id: 'sd-consistency-models', number: 8, title: 'Consistency Models', youtubeUrl: 'https://www.youtube.com/watch?v=Fm8iUFM2iWU', subtopics: [
    { title: 'Strong consistency and linearizability', youtubeUrl: 'https://www.youtube.com/watch?v=Fm8iUFM2iWU' },
    { title: 'Causal consistency and sequential consistency', youtubeUrl: 'https://www.youtube.com/watch?v=5BHizc7BPyE' },
    { title: 'Read-your-writes and monotonic reads/writes', youtubeUrl: 'https://www.youtube.com/watch?v=Fgr8CFZJ-_8' },
    { title: 'Tunable consistency and R + W > N quorums', youtubeUrl: 'https://www.youtube.com/watch?v=pGR42I_pY6c' },
  ] },
  { id: 'sd-bloom-filters', number: 9, title: 'Bloom Filters', youtubeUrl: 'https://www.youtube.com/watch?v=edOWKZE1t84', subtopics: [
    { title: 'Bit arrays and independent hash functions', youtubeUrl: 'https://www.youtube.com/watch?v=edOWKZE1t84' },
    { title: 'False positives and zero false negatives', youtubeUrl: 'https://www.youtube.com/watch?v=edOWKZE1t84' },
    { title: 'Sizing and optimal hash function count', youtubeUrl: 'https://www.youtube.com/watch?v=eCUm4U3WDpM' },
    { title: 'LSM SSTables, cache penetration, and web crawlers', youtubeUrl: 'https://www.youtube.com/watch?v=jGCv4r8CJEI' },
  ] },
  { id: 'sd-message-queues', number: 10, title: 'Message Queues', youtubeUrl: 'https://www.youtube.com/watch?v=oUJbuFMyBDk', subtopics: [
    { title: 'Queue vs. Publish-Subscribe models', youtubeUrl: 'https://www.youtube.com/watch?v=oUJbuFMyBDk' },
    { title: 'At-most-once, at-least-once, and exactly-once delivery', youtubeUrl: 'https://www.youtube.com/watch?v=jY02MB-sz8I' },
    { title: 'Backpressure, consumer groups, and partitioning', youtubeUrl: 'https://www.youtube.com/watch?v=jY02MB-sz8I' },
    { title: 'Dead letter queues and retry/backoff strategies', youtubeUrl: 'https://www.youtube.com/watch?v=YlzsdxqH1f4' },
  ] },
  { id: 'sd-rate-limiting', number: 11, title: 'Rate Limiting', youtubeUrl: 'https://www.youtube.com/watch?v=YV4ePyW3DO8', subtopics: [
    { title: 'Token Bucket, Leaky Bucket, and fixed/sliding windows', youtubeUrl: 'https://www.youtube.com/watch?v=YV4ePyW3DO8' },
    { title: 'Distributed Redis rate limiting with atomic scripts', youtubeUrl: 'https://www.youtube.com/watch?v=YV4ePyW3DO8' },
    { title: 'Client, server, and API gateway enforcement', youtubeUrl: 'https://www.youtube.com/watch?v=hWRRdICvMNs' },
    { title: 'HTTP 429 and Retry-After headers', youtubeUrl: 'https://www.youtube.com/watch?v=SfV42UuZEBY' },
  ] },
  { id: 'sd-api-gateway', number: 12, title: 'API Gateway', youtubeUrl: 'https://www.youtube.com/watch?v=hWRRdICvMNs', subtopics: [
    { title: 'Routing, composition, aggregation, and BFF patterns', youtubeUrl: 'https://www.youtube.com/watch?v=tmGnpU8xOGE' },
    { title: 'Authentication, authorization, rate limiting, and logging', youtubeUrl: 'https://www.youtube.com/watch?v=ZuQoN2x8T6k' },
    { title: 'REST to gRPC protocol translation', youtubeUrl: 'https://www.youtube.com/watch?v=njC24ts24Pg' },
    { title: 'Circuit breaking, retries, and transformations', youtubeUrl: 'https://www.youtube.com/watch?v=rvKKj7JU92g' },
  ] },
  { id: 'sd-monolith-microservices', number: 13, title: 'Monolith vs. Microservices', youtubeUrl: 'https://www.youtube.com/watch?v=fc6_NtD9soI', subtopics: [
    { title: 'Modular monoliths vs. distributed microservices', youtubeUrl: 'https://www.youtube.com/watch?v=fc6_NtD9soI' },
    { title: 'Service boundaries and bounded contexts', youtubeUrl: 'https://www.youtube.com/watch?v=am-HXycfalo' },
    { title: 'REST/gRPC vs. event-based communication', youtubeUrl: 'https://www.youtube.com/watch?v=STKCRSUsyP0' },
    { title: 'Service discovery, tracing, and independent deployments', youtubeUrl: 'https://www.youtube.com/watch?v=LI9xbRBp_zc' },
  ] },
  { id: 'sd-sql-nosql', number: 14, title: 'SQL vs. NoSQL', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=7260s', subtopics: [
    { title: 'ACID transactions vs. BASE properties', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=6976s' },
    { title: 'Schema-on-write vs. schema-on-read', youtubeUrl: 'https://www.youtube.com/watch?v=6GebEqt6Ynk' },
    { title: 'Key-value, document, wide-column, and graph models', youtubeUrl: 'https://www.youtube.com/watch?v=6GebEqt6Ynk' },
    { title: 'Normalization vs. access-pattern-driven denormalization', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=8308s' },
  ] },
  { id: 'sd-indexing', number: 15, title: 'Indexing', youtubeUrl: 'https://www.youtube.com/watch?v=scUtG_6M_lU', subtopics: [
    { title: 'B-Trees vs. LSM-Trees', youtubeUrl: 'https://www.youtube.com/watch?v=fajB-Q8GG1s' },
    { title: 'Clustered vs. non-clustered indexes', youtubeUrl: 'https://www.youtube.com/watch?v=scUtG_6M_lU' },
    { title: 'Composite indexes and leftmost prefix rule', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=6345s' },
    { title: 'Covering indexes, cardinality, and write amplification', youtubeUrl: 'https://www.youtube.com/watch?v=jGCv4r8CJEI' },
  ] },
  { id: 'sd-proxy', number: 16, title: 'Forward & Reverse Proxy', youtubeUrl: 'https://www.youtube.com/watch?v=PAEDJrGJyaY', subtopics: [
    { title: 'Client-side forwarding vs. server-side intermediation', youtubeUrl: 'https://www.youtube.com/watch?v=PAEDJrGJyaY' },
    { title: 'Anonymity, filtering, and outbound caching', youtubeUrl: 'https://www.youtube.com/watch?v=PAEDJrGJyaY' },
    { title: 'Load balancing, SSL offloading, compression, and DDoS protection', youtubeUrl: 'https://www.youtube.com/watch?v=lZVAI3PqgHc' },
    { title: 'Nginx, HAProxy, and Envoy', youtubeUrl: 'https://www.youtube.com/watch?v=lZVAI3PqgHc' },
  ] },
  { id: 'sd-health-checks', number: 17, title: 'Heartbeats & Health Checks', youtubeUrl: 'https://www.youtube.com/watch?v=QKq3_erGpD8', subtopics: [
    { title: 'Active probes vs. passive traffic monitoring', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=16086s' },
    { title: 'Liveness, readiness, and startup probes', youtubeUrl: 'https://www.youtube.com/watch?v=QKq3_erGpD8' },
    { title: 'Gossip protocols and Phi Accrual failure detection', youtubeUrl: 'https://www.youtube.com/watch?v=2wSYcyWCtx4' },
    { title: 'Timeout and threshold tuning', youtubeUrl: 'https://www.youtube.com/watch?v=43TDfUNsM3E' },
  ] },
  { id: 'sd-consistent-hashing', number: 18, title: 'Consistent Hashing', youtubeUrl: 'https://www.youtube.com/watch?v=zaRkONvyGr8', subtopics: [
    { title: 'Hash rings for nodes and keys', youtubeUrl: 'https://www.youtube.com/watch?v=zaRkONvyGr8' },
    { title: 'Minimizing remapping during node changes', youtubeUrl: 'https://www.youtube.com/watch?v=z-xxLoJAfmY' },
    { title: 'Virtual nodes to reduce load skew', youtubeUrl: 'https://www.youtube.com/watch?v=zaRkONvyGr8&t=421s' },
    { title: 'Consistent hashing with bounded loads', youtubeUrl: 'https://www.youtube.com/watch?v=jk6oiBJxcaA' },
  ] },
  { id: 'sd-idempotency', number: 19, title: 'Idempotency', youtubeUrl: 'https://www.youtube.com/watch?v=aEkDwxZo3R8', subtopics: [
    { title: 'Client idempotency keys and deduplication stores', youtubeUrl: 'https://www.youtube.com/watch?v=aEkDwxZo3R8' },
    { title: 'Safe retries for payments and orders', youtubeUrl: 'https://www.youtube.com/watch?v=aEkDwxZo3R8' },
    { title: 'HTTP method idempotency', youtubeUrl: 'https://www.youtube.com/watch?v=o_ldk1_jzqQ&t=1736s' },
    { title: 'Concurrent duplicates, locking, and state transitions', youtubeUrl: 'https://www.youtube.com/watch?v=aEkDwxZo3R8' },
  ] },
  { id: 'sd-distributed-transactions', number: 20, title: 'Distributed Transactions', youtubeUrl: 'https://www.youtube.com/watch?v=-_rdWB9hN1c', subtopics: [
    { title: 'Two-Phase and Three-Phase Commit', youtubeUrl: 'https://www.youtube.com/watch?v=II1y1HQ9Kww' },
    { title: 'Saga choreography vs. orchestration', youtubeUrl: 'https://www.youtube.com/watch?v=d2z78guUR4g' },
    { title: 'Compensating transactions', youtubeUrl: 'https://www.youtube.com/watch?v=d2z78guUR4g&t=560s' },
    { title: 'Transactional outbox and change data capture', youtubeUrl: 'https://www.youtube.com/watch?v=VGH6TlhEJpM' },
  ] },
  { id: 'sd-networking', number: 21, title: 'Networking & Communication Protocols', youtubeUrl: 'https://www.youtube.com/watch?v=lTW0rTfm1Gg', subtopics: [
    { title: 'DNS resolution, resolvers, GeoDNS, and Anycast', youtubeUrl: 'https://www.youtube.com/watch?v=27r4Bzuj5NQ' },
    { title: 'TCP, UDP, flow control, and congestion control', youtubeUrl: 'https://www.youtube.com/watch?v=lTW0rTfm1Gg&t=37670s' },
    { title: 'HTTP/1.1, HTTP/2 multiplexing, and HTTP/3 QUIC', youtubeUrl: 'https://www.youtube.com/watch?v=i83ruoAt-Ys' },
    { title: 'REST, GraphQL, gRPC, WebSockets, SSE, polling, and webhooks', youtubeUrl: 'https://www.youtube.com/watch?v=y7_gJXrVzLk' },
  ] },
  { id: 'sd-fault-tolerance', number: 22, title: 'Fault Tolerance & Resilience', youtubeUrl: 'https://www.youtube.com/watch?v=9qKlNXqDIUA', subtopics: [
    { title: 'Closed, open, and half-open circuit breaker states', youtubeUrl: 'https://www.youtube.com/watch?v=rvKKj7JU92g' },
    { title: 'Bulkheads and resource isolation', youtubeUrl: 'https://www.youtube.com/watch?v=9qKlNXqDIUA' },
    { title: 'Exponential backoff and jitter', youtubeUrl: 'https://www.youtube.com/watch?v=SHkbPm1Wrno' },
    { title: 'Timeouts, deadlines, load shedding, and degradation', youtubeUrl: 'https://www.youtube.com/watch?v=9qKlNXqDIUA' },
  ] },
  { id: 'sd-coordination-consensus', number: 23, title: 'Distributed Coordination & Consensus', youtubeUrl: 'https://www.youtube.com/watch?v=rN6ma561tak', subtopics: [
    { title: 'Raft and Paxos consensus', youtubeUrl: 'https://www.youtube.com/watch?v=uXEYuDwm7e4' },
    { title: 'Distributed locking, Redlock, and fencing tokens', youtubeUrl: 'https://www.youtube.com/watch?v=Eqeqik5cVfs' },
    { title: 'Leader election and split-brain prevention', youtubeUrl: 'https://www.youtube.com/watch?v=uXEYuDwm7e4' },
    { title: 'UUID, Snowflake, ULID, Lamport, and vector clocks', youtubeUrl: 'https://www.youtube.com/watch?v=Ay7A4o4AVr8' },
  ] },
  { id: 'sd-specialized-storage', number: 24, title: 'Specialized Storage & Search', youtubeUrl: 'https://www.youtube.com/watch?v=6GebEqt6Ynk', subtopics: [
    { title: 'Object storage, multipart uploads, and pre-signed URLs', youtubeUrl: 'https://www.youtube.com/watch?v=QQOOIVyCcHg' },
    { title: 'Elasticsearch inverted indexes and BM25', youtubeUrl: 'https://www.youtube.com/watch?v=4Xe_iMYxBQc' },
    { title: 'Time-series partitioning, downsampling, and compression', youtubeUrl: 'https://www.youtube.com/watch?v=IaZ4hJ3G7wc' },
    { title: 'Geohash, Quadtrees, R-trees, S2, and distributed filesystems', youtubeUrl: 'https://www.youtube.com/watch?v=tu6QKpV7GiI' },
  ] },
  { id: 'sd-data-events', number: 25, title: 'Data & Event Architectures', youtubeUrl: 'https://www.youtube.com/watch?v=STKCRSUsyP0', subtopics: [
    { title: 'Event notification vs. event-carried state', youtubeUrl: 'https://www.youtube.com/watch?v=STKCRSUsyP0' },
    { title: 'Event sourcing and snapshotting', youtubeUrl: 'https://www.youtube.com/watch?v=ck7t592bvBg' },
    { title: 'CQRS and read/write synchronization', youtubeUrl: 'https://www.youtube.com/watch?v=8eNhJPjZSsY' },
    { title: 'Batch, stream, Lambda, Kappa, and CDC architectures', youtubeUrl: 'https://www.youtube.com/watch?v=gfWLnXBDTwQ' },
  ] },
  { id: 'sd-security-observability', number: 26, title: 'Security & Observability', youtubeUrl: 'https://www.youtube.com/watch?v=aFfeYlz90vw', subtopics: [
    { title: 'OAuth 2.0, OIDC, JWT, RBAC, and ABAC', youtubeUrl: 'https://www.youtube.com/watch?v=ZuQoN2x8T6k' },
    { title: 'TLS, mTLS, encryption, and key management', youtubeUrl: 'https://www.youtube.com/watch?v=QNwQ90hI874' },
    { title: 'DDoS, SQL injection, XSS, CSRF, and SSRF', youtubeUrl: 'https://www.youtube.com/watch?v=aFfeYlz90vw' },
    { title: 'Logs, metrics, tracing, SLI, SLO, SLA, and alerting', youtubeUrl: 'https://www.youtube.com/watch?v=Q2K1rJn67X8' },
  ] },
];
