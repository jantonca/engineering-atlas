### Choose tools for the lab

Adoption describes use. Maturity applies to the feature named. “Unknown” means the sources do not establish broad use or a growth trend. REST and Postgres have majority use in the cited surveys. [Postman API survey](https://www.postman.com/state-of-api/2025/) · [Stack Overflow technology survey](https://survey.stackoverflow.co/2026/technology)

<details class="tool-notes">
<summary>Describe the contract</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off'">

| Tool | Use it for | Trade-off |
|---|---|---|
| REST with OpenAPI <span class="rv-label">Adoption Standard (REST) · Maturity Stable</span> | Describe HTTP paths, schemas, status codes and authentication in a shared contract. | Fits a public order API with predictable resources. Multiple clients may need different views of one resource. [OpenAPI specification](https://spec.openapis.org/oas/latest.html) |
| GraphQL <span class="rv-label">Adoption 33% (Postman 2025 respondents) · Maturity Stable</span> | Let each client select related fields from a typed schema. | Useful for many changing views. Account for resolver cost and field access. REST is simpler for one fixed receipt. [GraphQL](https://graphql.org/learn/) |
| Apollo Federation <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Combine schemas owned by different teams into one graph. | Teams keep control of their subgraphs. The router adds coordination and network calls. One schema suits a single team. [Federated schemas](https://www.apollographql.com/docs/graphos/schema-design/federated-schemas/federation) |
| tRPC <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Share TypeScript procedure types between a server and its clients. | Fits an app whose two ends change together. Validate input at runtime. Prefer an explicit language-neutral contract for external clients. [tRPC](https://trpc.io/docs) |
| gRPC <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Generate clients for typed service calls, including streaming. | Useful between services in different languages. Browsers use a compatible transport such as gRPC-Web, with different streaming support. [gRPC concepts](https://grpc.io/docs/what-is-grpc/core-concepts/) · [gRPC-Web](https://github.com/grpc/grpc-web) |

</div>
</details>

<details class="tool-notes">
<summary>Run the code and deliver the job</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off'">

| Tool | Use it for | Trade-off |
|---|---|---|
| AWS Lambda <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Run a function on an event, such as a queued image task. | Fits bursts with bounded execution time. Use a longer-lived worker if the job cannot fit the function’s limits. [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) |
| Cloudflare Workers <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Run request handlers on a distributed network. | A local catalogue read benefits from nearby compute. Place a handler with many origin calls near that origin. [Placement](https://developers.cloudflare.com/workers/configuration/placement/) |
| Amazon SQS standard queue <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Buffer print jobs until a worker can take one. | Expect redelivery and possible reordering. Use a replayable log when several teams need the same history. [SQS delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html) |
| Apache Kafka <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Keep an event log that independent consumers can replay within its retention window. | Order holds within a partition. Choose a work queue for one worker pool that only needs outstanding jobs. [Kafka concepts](https://kafka.apache.org/intro/) |

</div>
</details>

<details class="tool-notes">
<summary>Store the order, cache a read</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off'">

| Tool | Use it for | Trade-off |
|---|---|---|
| PostgreSQL <span class="rv-label">Adoption Standard · Maturity Stable</span> | Keep durable orders, constraints and transactions. | A good home for the payment record and outbox. Cache repeated reads separately when evidence warrants it. [Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html) |
| Redis <span class="rv-label">Adoption 28% (Stack Overflow 2026 database respondents) · Maturity Stable</span> | Cache catalogue lookups by key. | An eviction policy may remove data under memory pressure. Keep a durable source for records the lab cannot reconstruct. [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) |
| SQLite at the edge (Cloudflare D1) <span class="rv-label">Adoption Unknown · Maturity Stable (core D1)</span> | Query a managed database with SQLite semantics from a Worker. | Check where the data lives. Writes go to the primary. A nearby read replica can lag. Keep an existing Postgres database when its transactions and placement fit. [D1](https://developers.cloudflare.com/d1/) · [Read replication](https://developers.cloudflare.com/d1/best-practices/read-replication/) |

</div>
</details>

<details class="tool-notes">
<summary>Package and provision the service</summary>
<div class="rv-table" style="--c2: 'Use it for'; --c3: 'Trade-off'">

| Tool | Use it for | Trade-off |
|---|---|---|
| Terraform / OpenTofu <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Describe infrastructure as code. Preview changes before applying them. | Useful when infrastructure has its own review cycle. Check provider compatibility and protect the state file. [Terraform](https://developer.hashicorp.com/terraform/intro) · [OpenTofu](https://opentofu.org/docs/intro/) |
| AWS CDK <span class="rv-label">Adoption Unknown · Maturity Stable</span> | Define AWS resources in a programming language and produce CloudFormation templates. | Fits an AWS team that shares constructs. Review the generated changes. A multi-cloud team may prefer OpenTofu. [AWS CDK](https://docs.aws.amazon.com/cdk/v2/guide/home.html) |
| SST <span class="rv-label">Adoption Unknown · Maturity Stable (core framework)</span> | Connect app code to infrastructure through deployment components. | Useful when one team owns both. Keep the existing provisioning system if another team owns the resources. [SST documentation](https://sst.dev/docs/) |
| Containers / Kubernetes <span class="rv-label">Adoption Standard (Kubernetes among surveyed container users) · Maturity Stable</span> | A container packages the worker and its runtime. Kubernetes schedules containers and can replace failed ones. | A managed container service can run one worker pool. A cluster makes sense when teams need shared scheduling and can operate it. [Containers](https://www.docker.com/resources/what-container/) · [Kubernetes](https://kubernetes.io/docs/concepts/overview/) · [CNCF survey](https://www.cncf.io/reports/the-cncf-annual-cloud-native-survey/) |

</div>
</details>
