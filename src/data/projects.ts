export type Metric = { value: string; label: string };
export type Section = { heading: string; body: string[] };

/** Each project's architecture diagram lives in src/data/diagrams.ts under the same slug. */
export type Project = {
  slug: string;
  title: string;
  kind: string;
  oneLiner: string;
  context: string;
  period: string;
  role: string;
  metrics: Metric[];
  problem: string[];
  constraints: string[];
  approach: Section[];
  results: string[];
  stack: { group: string; items: string[] }[];
  repo: string | null;
  demo: string | null;
  repoNote: string | null;
  featured: boolean;
};

const PRIVATE = "Client work, private repository";

export const projects: Project[] = [
  {
    slug: "conversational-analytics-agent",
    title: "Guarded NL-to-SQL Analytics Agent",
    kind: "Agentic AI · Data Systems",
    oneLiner:
      "An agent that turns plain-English questions into checked SQL over a BigQuery warehouse. It started as a Python service and now runs as the data sub-agent of the platform's chat assistant.",
    context: "Client: an AI marketing-creative platform",
    period: "Sep 2026 – Present",
    role:
      "One of 3 developers. In the first version I built the SQL safety layers (column sensitivity, client scope, cost approval), verified-query retrieval, the chart layer and the eval suite. In the second version I made the data sub-agent leaner and faster and moved the evals onto the chat assistant.",
    metrics: [
      { value: "0.83 → 0.98", label: "retrieval hit@3, 128 questions" },
      { value: "22–32%", label: "less data-tool time per question" },
      { value: "5 GB", label: "approval step, bound to a query hash" },
      { value: "122", label: "eval questions: data, chart, answer" },
    ],
    problem: [
      "Internal teams answered data questions through a legacy BI tool with 145 dashboard pages. The platform wanted to replace it with an agent that answers plain-English questions straight from the warehouse.",
      "A model that writes SQL can also write SQL that leaks a sensitive column, reads another client's rows or scans terabytes. Prompt rules cannot promise that none of that happens.",
    ],
    constraints: [
      "Client data stays in GCP, so the models run on Vertex AI in the EU.",
      "The model must never widen a client's scope or see raw sensitive values.",
      "Every query runs under a hard byte cap, with a human approval step above a soft cap.",
      "Inside the chat assistant, the agent acts with the user's own permissions, never a shared service account.",
    ],
    approach: [
      {
        heading: "Safety in code layers, not prompts",
        body: [
          "The model writes SQL. Deterministic code then parses it with sqlglot: one SELECT only, an allowlist of tables, banned functions, then a rewrite that is parsed again and compared with the original.",
          "One agent with guarded tools replaced a planned reviewer agent, which would have cost 2 to 3 times the latency and spend.",
        ],
      },
      {
        heading: "Column sensitivity that follows the data",
        body: [
          "I tagged columns as blocked or aggregate-only and tracked those tags through CTEs, subqueries and UNIONs. An aggregate-only column can feed a count, a join or a filter, but it never reaches the output, so distinct-user counts still work.",
          "Client scope comes from the app on each run, never from the model, and wraps the query as a parameterised subquery the model cannot edit.",
        ],
      },
      {
        heading: "Approval bound to the exact query",
        body: [
          "Every query takes one path: dry run, a 20 GB hard cap, then a 5 GB soft cap that asks the user to approve. The approval token is a hash of the exact SQL and its parameters, so an approved query cannot change after the user says yes.",
        ],
      },
      {
        heading: "Retrieval over verified queries",
        body: [
          "Before writing new SQL, the agent searches a library of verified queries. I built the first hybrid search (full text plus embeddings, with rank fusion) and later the SQLite index behind the MCP server. On 128 labelled questions, hit@3 rose from 0.83 with keywords alone to 0.98 with vectors.",
        ],
      },
      {
        heading: "Second version: a lean sub-agent",
        body: [
          "The team then moved the data layer to a TypeScript data server with MCP tools. It checks each query with a BigQuery dry run, scopes rows by the user's permissions and enforces a daily byte budget. The agent became a sub-agent of the platform's chat assistant.",
          "I made that sub-agent leaner. It now gets only the cards it can draw and none of the assistant's file or creative rules. Each data-server call is 1 JSON-RPC POST instead of a full MCP session, and the entity catalog is embedded in the background at build time.",
        ],
      },
      {
        heading: "Evals decide the defaults",
        body: [
          "The lowest reasoning level made the sub-agent faster and cheaper. A 129-question eval then showed that it picked the reviewed query less often (85 times instead of 100) and wrote its own SQL more often. So the default moved to the middle level: speed is not worth a worse query choice.",
        ],
      },
    ],
    results: [
      "The golden set passed 42 of 42 over 3 runs, and the holdout set passed 60 of 60.",
      "In the first version, charts moved from Vega to ECharts with 17 types, and a chart over the size limit folds instead of failing.",
      "With 1 POST per call, the 6 data tools took 22–32% less time per question, and the first catalog lookup on a new worker dropped from about 7.2 s to 0.9 s.",
      "The 122-question eval suite now runs against the chat assistant and grades the cards it presents: data, chart and written answer.",
    ],
    stack: [
      { group: "Agent", items: ["Agno", "Claude + Gemini on Vertex AI", "FastAPI", "MCP"] },
      { group: "SQL safety", items: ["sqlglot", "BigQuery dry run"] },
      { group: "Data", items: ["BigQuery", "PostgreSQL + pgvector", "SQLite FTS5", "Redis"] },
      { group: "Second version", items: ["TypeScript data server", "JSON-RPC", "Chat-assistant sub-agent"] },
      { group: "Interface", items: ["Next.js", "React 19", "ECharts", "Zod"] },
      { group: "Quality", items: ["pytest", "vitest", "LLM-judge evals", "OpenTelemetry"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "agent-observability-platform",
    title: "Production LLM Shopping Assistant",
    kind: "Agentic AI · RAG · Streaming Data",
    oneLiner:
      "A LangGraph shopping assistant on a national retailer's product pages, with the review RAG, comparison pipeline and streaming log pipeline behind it.",
    context: "Client: a Fortune 5 US healthcare retailer",
    period: "Jan 2026 – Jul 2026",
    role:
      "One of several engineers, working across the assistant. I set up the review ingestion and the RAG system around it, and wrote the live price tool, most of the comparison-factor code, the Dataflow log pipeline and most of the observability dashboard.",
    metrics: [
      { value: "965K", label: "product reviews in the RAG store" },
      { value: "0", label: "duplicates in the review audit" },
      { value: "5", label: "analytics tables built at ingest" },
      { value: "82", label: "tests on the log pipeline" },
    ],
    problem: [
      "A shopping assistant answers questions about one product on the retailer's product pages: details, reviews, coupons, store stock and add to cart. The team could not see which agent nodes were slow, where requests failed, or whether the assistant led to an add-to-cart.",
      "The first log ingestor ran on Cloud Run. It started 3 BigQuery jobs for each finished request, which hit BigQuery quotas in May 2026, and a 10 s sleep that waited for late logs broke the Pub/Sub ack deadline.",
    ],
    constraints: [
      "Pub/Sub delivers at least once, so redelivery is normal, not rare.",
      "The raw log table must keep every message.",
      "Product comparisons must not call an LLM at request time.",
      "Deploys run through GitOps across QA and production.",
    ],
    approach: [
      {
        heading: "A router, agent loops and review RAG",
        body: [
          "The assistant runs on LangGraph behind FastAPI, with Redis sessions. A router sends each question to the right flow. Agent loops call the retailer's APIs for price, store stock and add to cart, and review questions go to a RAG search over the product reviews.",
        ],
      },
      {
        heading: "Review ingestion that can run twice",
        body: [
          "I set up the ingestion that loads 965K product reviews into PostgreSQL and Qdrant. A status state machine and primary-key upserts make it idempotent, so a second run adds no duplicates.",
        ],
      },
      {
        heading: "Streaming Dataflow instead of Cloud Run",
        body: [
          "I rebuilt log ingestion as an Apache Beam job on Dataflow. Each request gets a session window with a 10 s gap and 60 s of allowed lateness, which replaced the sleep. Early triggers stay off, because early firing wrote partial duplicate rows.",
        ],
      },
      {
        heading: "Two sinks for two jobs",
        body: [
          "Every raw event lands in BigQuery. Five extractors write small, pre-shaped analytics tables (request summary, errors, traces, tool calls, LLM calls) to Cloud SQL, so the dashboard reads those instead of parsing JSON at query time.",
        ],
      },
      {
        heading: "A log contract the pipeline can trust",
        body: [
          "I added a node prefix, TOOL_START / TOOL_END / TOOL_FAILED events and a filter that drops noise before Pub/Sub. Before this, 55% of errors carried no node name.",
        ],
      },
      {
        heading: "Comparisons without an LLM at request time",
        body: [
          "A Dataflow job asks Gemini on Vertex AI for 4 to 5 comparison factors per product category and a value per product, once, and stores them. The compare tool then builds the table in plain Python. It replaced a 333-line comparison prompt.",
        ],
      },
    ],
    results: [
      "Log ingestion left the BigQuery quota path. The design estimate put Dataflow at $500–800 a month against $3,500–17,500 for the Cloud Run path, at 200K requests a day.",
      "A Streamlit dashboard with 6 tabs (overview, node metrics, errors, traces, raw logs, out-of-context) shows errors, traces and add-to-cart counts, and runs its SQL fetches in parallel.",
      "A QA audit of 965,869 review rows found no duplicates.",
      "A live price tool and a deterministic comparison tool shipped in the agent.",
    ],
    stack: [
      { group: "Agent", items: ["LangGraph", "FastAPI", "Redis", "Qdrant RAG"] },
      { group: "Data", items: ["Pub/Sub", "Dataflow (Apache Beam)", "BigQuery", "Cloud SQL", "Vertex AI Gemini"] },
      { group: "Interface", items: ["Streamlit", "Plotly"] },
      { group: "Infra", items: ["Kubernetes", "Helm", "ArgoCD", "GitHub Actions", "Distroless Docker"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "clinic-document-extraction",
    title: "LLM Document Extraction for a Health Platform",
    kind: "LLM Systems · Backend",
    oneLiner:
      "SQS stages that mask, classify and extract lab reports and consultation transcripts with LLMs, inside the NestJS GraphQL backend of a preventive-health clinic.",
    context: "Client: a preventive-health clinic platform",
    period: "Aug 2026 – Oct 2026",
    role:
      "Backend developer on a team of about 8. I built case-sheet extraction from transcripts, vendor and report-date classification, biomarker ratios, Lp(a) unit conversion and prescription vitals.",
    metrics: [
      { value: "3", label: "case-sheet versions shipped" },
      { value: "7", label: "biomarker ratios added" },
      { value: "19", label: "SQS queues, each with a DLQ" },
      { value: "81", label: "database tables in the service" },
    ],
    problem: [
      "Members and staff upload lab, genomics, epigenetic and gut-health reports, and doctors record consultations. Physicians need structured values from all of it to write care plans.",
      "These files hold personal health data. A model must not see names on a page, and its output must not go into the medical record without checks.",
    ],
    constraints: [
      "No stage may see an unmasked page.",
      "LLM output must match a typed schema, or the stage fails with a clear status.",
      "The case-sheet question catalog changes, so a fixed schema goes out of date.",
      "Each stage runs as an SQS worker and fails into a dead-letter queue, never silently.",
    ],
    approach: [
      {
        heading: "Mask first, then read",
        body: [
          "A Lambda turns each report into page images, finds text and personal data with Textract and Comprehend, and paints black boxes over it. Only the masked images go on to classification and extraction.",
        ],
      },
      {
        heading: "One source for the report date",
        body: [
          "I made classification the only place that reads the vendor and the report date. If the date is missing, the stage retries only the date, once, and then fails with DATE_EXTRACTION_FAILED instead of letting each extractor guess.",
        ],
      },
      {
        heading: "A schema built on each call",
        body: [
          "For transcripts, I build the Zod schema on each call from the live question catalog: keyed by token, as a discriminated union, with scale bounds. My first version made one LLM call per section; the final version makes one call in total.",
        ],
      },
      {
        heading: "Code re-checks the model",
        body: [
          "After extraction, code drops answers that leak masked tokens, miss required fields or fall outside a scale. The model proposes; code decides what is stored.",
        ],
      },
    ],
    results: [
      "Case sheets fill from consultation transcripts (.docx, .txt or .vtt) in one tracked job.",
      "Every report gets its vendor and report date from one place, or a clear failure status.",
      "Blood results gained 7 computed ratios and a dedicated Lp(a) unit conversion.",
      "Prescription vitals live in versioned JSON with partial merge.",
    ],
    stack: [
      { group: "Backend", items: ["TypeScript", "NestJS", "GraphQL (Apollo)", "TypeORM"] },
      { group: "Data", items: ["PostgreSQL", "Redis", "AWS SQS", "S3"] },
      { group: "LLM", items: ["OpenAI Agents SDK", "Claude", "Zod structured output"] },
      { group: "AWS AI", items: ["Textract", "Comprehend", "GuardDuty"] },
      { group: "Quality", items: ["Jest"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "pharma-campaign-intelligence",
    title: "Pharma Campaign Intelligence Workspace",
    kind: "Data Product · Prototype",
    oneLiner:
      "A Streamlit workspace that pulls 10 free public data sources into one view of pharma companies, trials, campaigns and sentiment.",
    context: "Internal accelerator",
    period: "Jun 2026 – Jul 2026",
    role: "Only developer.",
    metrics: [
      { value: "10", label: "public data connectors" },
      { value: "7", label: "analysis pages" },
      { value: "27", label: "offline tests" },
      { value: "6.6K", label: "lines of Python" },
    ],
    problem: [
      "Pharma marketing teams follow competitors across trial registries, FDA data, news, research and financial filings. Each source has its own API and its own format.",
      "The accelerator had to show the full workflow quickly, using only free or free-tier sources.",
    ],
    constraints: [
      "Free or free-tier APIs only.",
      "Tests run offline, with no network calls.",
      "Start on SQLite, but stay ready for PostgreSQL.",
      "No LLM calls in version 1; campaign data is synthetic for now.",
    ],
    approach: [
      {
        heading: "One connector per source",
        body: [
          "Each source (ClinicalTrials.gov, openFDA, Drugs@FDA, FAERS, Europe PMC, GDELT, Wikimedia, SEC EDGAR, Yahoo Finance and FMP) has its own connector with tenacity retries, so one slow API does not stop the others.",
        ],
      },
      {
        heading: "A typed store behind the pages",
        body: [
          "Connectors write through SQLAlchemy models to SQLite. Moving to PostgreSQL is a change of connection string.",
        ],
      },
      {
        heading: "Pages for real questions",
        body: [
          "A company watchlist drives 7 pages: command center, market landscape, share of voice and sentiment, campaign library, compare, research radar and financials.",
        ],
      },
    ],
    results: [
      "A working demo across 10 live public sources.",
      "27 offline tests cover the connectors with saved fixtures.",
      "LLM-generated campaign themes are the next planned step.",
    ],
    stack: [
      { group: "App", items: ["Python", "Streamlit", "pandas"] },
      { group: "Data", items: ["SQLAlchemy", "SQLite", "requests", "tenacity"] },
    ],
    repo: null,
    demo: null,
    repoNote: "Internal accelerator, private repository",
    featured: false,
  },
  {
    slug: "vehicle-pose-classification",
    title: "Vehicle Pose and View Classification",
    kind: "Computer Vision · MLOps",
    oneLiner:
      "A YOLO11-pose model and a geometric validator that check a car is at the requested angle before a dealership photo is taken, trained through SageMaker pipelines.",
    context: "Client: a dealership imaging company",
    period: "Oct 2025 – Jan 2026",
    role: "Led and built it as the only developer: data, model, validators, the labelling loop and the 3 SageMaker pipelines.",
    metrics: [
      { value: "99.5%", label: "correct view class (validation)" },
      { value: "4,809", label: "training images" },
      { value: "16.5 s", label: "median human review per image" },
      { value: "3", label: "SageMaker pipelines" },
    ],
    problem: [
      "Dealership photos must show each car from set angles. A wrong angle means a retake, often after the car has gone.",
      "A segmentation heuristic fitted a line to the bottom of the car's mask, but it confused some views, and the rear-left case never worked.",
    ],
    constraints: [
      "The model runs in a capture app, so it must export to CoreML and ONNX.",
      "Production photos arrive all the time in the client's S3 bucket.",
      "Labels cost human time; reviewers should check labels, not draw them.",
    ],
    approach: [
      {
        heading: "Wheels plus geometry",
        body: [
          "One YOLO11-pose model returns the vehicle box, a view class and 4 wheel keypoints. A rule-based validator then checks wheel order, axle width, containment and angles for each view.",
        ],
      },
      {
        heading: "Mirror instead of collect",
        body: [
          "Right-side photos are flipped into left-side classes for training and mapped back at inference, so 3 validators cover 8 views instead of 6.",
        ],
      },
      {
        heading: "A labelling loop",
        body: [
          "The latest model pre-labels new photos in Label Studio through its ML backend. 571 of the 574 reviewed production images started from a prediction.",
        ],
      },
      {
        heading: "Pipelines on SageMaker",
        body: [
          "Three pipelines cover ingestion, label conversion, and training with test-split evaluation, ONNX and CoreML export and an MLflow registry. A human review step sits between them on purpose.",
        ],
      },
    ],
    results: [
      "731 of 735 validation vehicles got the correct view class.",
      "Pose replaced segmentation, which reached 95.4% on its own validation set.",
      "Reviewers checked production images at a median of 16.5 s each.",
      "Validator thresholds were loosened after review to cut false negatives.",
    ],
    stack: [
      { group: "Vision", items: ["YOLO11-pose", "PyTorch", "OpenCV", "SAM 2.1"] },
      { group: "Data", items: ["Label Studio", "Roboflow", "S3"] },
      { group: "MLOps", items: ["SageMaker Pipelines", "MLflow"] },
      { group: "Export", items: ["ONNX", "CoreML FP16"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "expert-network-rag",
    title: "Expert-Opinion RAG for an Expert Network",
    kind: "Agentic AI · RAG",
    oneLiner:
      "A LangGraph pipeline that turns a business question into ranked opinions from matching experts, run from a queue and returned by webhook.",
    context: "Client: a go-to-market expert-network startup",
    period: "Oct 2025",
    role:
      "Contributor on the expert-opinion graph: query refinement, the merged query expander, score sorting and the webhook payload, plus a local queue test kit.",
    metrics: [
      { value: "8", label: "sub-queries per question" },
      { value: "6.0", label: "judge score to pass" },
      { value: "Top 3", label: "experts returned" },
      { value: "Async", label: "SQS in, webhook out" },
    ],
    problem: [
      "Business users ask go-to-market questions. The platform answers with opinions from its experts, grounded in each expert's own uploaded documents.",
      "A full answer needs many retrievals and LLM calls. Run synchronously, the request timed out.",
    ],
    constraints: [
      "Answers come only from the selected expert's documents.",
      "Long jobs cannot hold an HTTP request open.",
      "Each sub-query should surface a different expert, not 5 chunks from one.",
    ],
    approach: [
      {
        heading: "Queue in, webhook out",
        body: [
          "The app puts a message on SQS. An in-process asyncio consumer runs the graph and posts the top 3 insights back by webhook.",
        ],
      },
      {
        heading: "Refine, then expand",
        body: [
          "The graph first rewrites the business question, then expands it into 8 sub-queries. Each sub-query runs a hybrid search (dense plus sparse vectors with rank fusion) in Qdrant.",
        ],
      },
      {
        heading: "One expert per sub-query",
        body: [
          "For each sub-query the graph keeps one unique expert and writes an insight from that expert's chunks. An LLM judge scores it, the graph sorts by score, and the best 3 go out.",
        ],
      },
    ],
    results: [
      "Insights return without HTTP timeouts.",
      "A local test kit (ElasticMQ plus saved sends for 9 message types) let the team test queue flows offline.",
    ],
    stack: [
      { group: "LLM", items: ["LangGraph", "LangChain", "OpenAI"] },
      { group: "Retrieval", items: ["Qdrant", "Hybrid search", "RRF"] },
      { group: "Backend", items: ["FastAPI", "AWS SQS", "PostgreSQL", "Redis"] },
      { group: "Deploy", items: ["Docker Compose", "nginx"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: false,
  },
  {
    slug: "unattended-luggage-detection",
    title: "Unattended Luggage Detection for Security Robots",
    kind: "Computer Vision · Video Analytics",
    oneLiner:
      "A video-analytics module that finds people and bags in a security robot's camera stream, tracks them, and alerts when a bag is left alone.",
    context: "Client: a security-robotics company",
    period: "Dec 2024 – Sep 2025",
    role:
      "I built the alert adapter for a fixed-camera AI box and a first prototype of the luggage rules. Then I built and audited the datasets, tuned and trained the detectors (YOLO11 and RF-DETR), ran the benchmarks and served RF-DETR on Triton. The production engine logic and trackers are mostly the team's.",
    metrics: [
      { value: "301K", label: "images in the cleaned base set" },
      { value: "0.80 vs 0.75", label: "mAP50, RF-DETR vs YOLO11" },
      { value: "100", label: "YOLO11 tuning trials" },
      { value: "6,516", label: "boxes in the robot-camera set" },
    ],
    problem: [
      "Security robots patrol public spaces. Staff want an alert when a bag stays still with nobody near it.",
      "Robot cameras see bags from low, moving angles that public datasets do not cover, and false alarms quickly teach staff to ignore alerts.",
    ],
    constraints: [
      "The engine runs on CPU in a small container (2 CPU, 2 GB).",
      "Frames arrive as Kinesis Video fragments, not as a clean video file.",
      "Owner-to-bag identity was out of scope, so the rule must work without it.",
    ],
    approach: [
      {
        heading: "Rules that do not need the owner",
        body: [
          "A bag counts as attended while a person is within 125 px of it or the bag moves. Timers then decide when a still bag becomes unattended.",
        ],
      },
      {
        heading: "Read less, on purpose",
        body: [
          "The engine reads only the newest fragment and 1 frame in 30, which fits the CPU budget.",
        ],
      },
      {
        heading: "Two label spaces",
        body: [
          "I built a cleaned 21-class foundation set and a 4-class robot-camera set (person, backpack, handbag, suitcase: 1,330 images, 6,516 boxes), and fine-tuned base weights instead of retraining on the small set.",
        ],
      },
      {
        heading: "Audit the data before training",
        body: [
          "I checked both sets for wrong labels, class imbalance (18 people for every suitcase) and wrong class mappings. The clean-up removed 4,661 orphan images, 2,372 orphan labels and 6 corrupt images from the foundation set.",
        ],
      },
      {
        heading: "Fixed cameras first",
        body: [
          "Before the robot work, I built the adapter for fixed CCTV cameras that run their own AI box. It subscribes to the box's alerts, receives its push alerts and saves their JSON and images, and exposes APIs that take the alerts in.",
        ],
      },
      {
        heading: "RF-DETR for fewer false alarms",
        body: [
          "I tuned YOLO11 over 100 trials and trained RF-DETR, which gave fewer false positives, then served it from Triton with the ONNX Runtime backend over gRPC.",
        ],
      },
    ],
    results: [
      "RF-DETR reached 0.80 mAP50 on the robot-camera set, against 0.75 for the tuned YOLO11. The two use different evaluators, so the gap is a guide, not an exact measure.",
      "Alerts reach the security app as an image in S3 plus JSON to the cloud API, with a throttle per module.",
      "Triton serving works as a demo; it is not yet wired into the engine.",
    ],
    stack: [
      { group: "Detection", items: ["YOLO11", "RF-DETR"] },
      { group: "Tracking", items: ["ByteTrack", "DeepSORT"] },
      { group: "Serving", items: ["NVIDIA Triton", "ONNX Runtime", "gRPC"] },
      { group: "Data", items: ["COCO", "Label Studio", "Roboflow"] },
      { group: "Cloud", items: ["Kinesis Video Streams", "S3", "Docker"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "legal-dataset-pipeline",
    title: "Legal Corpus Collection for SLM Pretraining",
    kind: "Data Engineering",
    oneLiner:
      "A 4-stage, multi-process pipeline that harvested 16.5M court-document links and collected judgments and legislation for continued pretraining of a legal small language model.",
    context: "Internal R&D",
    period: "May 2025 – Jun 2025",
    role:
      "Main author (46 of 55 commits): the 4 stages, the process pool, session handling, failure capture, S3 upload, Slack monitoring and the Docker setup.",
    metrics: [
      { value: "16.5M", label: "unique document links harvested" },
      { value: "32.6M", label: "documents listed on the source" },
      { value: "14", label: "worker processes" },
      { value: "400", label: "result cap beaten by date splitting" },
    ],
    problem: [
      "A small language model for Indian law needs a large corpus of court judgments and legislation. The public source lists over 32 million documents but has no bulk export.",
      "Search on the site returns at most 400 results per query, and aggressive scraping gets blocked.",
    ],
    constraints: [
      "Stay polite: a fixed request rate per process and no proxy pool.",
      "Runs take days, so a crash must not lose progress.",
      "VM disks are small, so documents must leave the machine as they arrive.",
    ],
    approach: [
      {
        heading: "Four stages joined by files",
        body: [
          "Sections, years, document links and documents each read the previous stage's JSON and write their own. Any stage can re-run alone or be split across machines.",
        ],
      },
      {
        heading: "Split busy years by date",
        body: [
          "When a year has more than 400 results, stage 3 splits it into months, then weeks, then days, until each window fits under the cap.",
        ],
      },
      {
        heading: "Processes outside, asyncio inside",
        body: [
          "Stage 3 runs one process per category (14 in total) with asyncio inside each, behind a token bucket of 2 requests per second.",
        ],
      },
      {
        heading: "Built to restart",
        body: [
          "Stage 4 checkpoints before each document and writes failures in the stage's own input format, so they re-run directly. It uploads each document to S3, deletes the local copy, and reports progress to Slack.",
        ],
      },
    ],
    results: [
      "16,506,551 unique document IDs harvested.",
      "Runs in Docker on AWS EC2 and a GCP VM, with logs to CloudWatch and the Ops Agent.",
      "Each document is one JSON file with metadata, ready for metadata-conditioned pretraining.",
    ],
    stack: [
      { group: "Scraping", items: ["Python", "asyncio", "aiohttp", "requests", "Playwright", "lxml"] },
      { group: "Concurrency", items: ["ProcessPoolExecutor", "Token bucket"] },
      { group: "Cloud", items: ["AWS S3", "AWS EC2", "GCP", "Docker"] },
      { group: "Monitoring", items: ["Slack SDK", "CloudWatch"] },
    ],
    repo: null,
    demo: null,
    repoNote: "Internal R&D, private repository",
    featured: false,
  },
  {
    slug: "smart-seating-edge-ai",
    title: "Smart Seating for ADAS Vehicles",
    kind: "Edge AI · Computer Vision",
    oneLiner:
      "A two-camera vision pipeline on NVIDIA Jetson AGX Orin that estimates a driver's height and weight and sends them to the seat ECU.",
    context: "Product for an automotive client, shown at expos",
    period: "Nov 2024 – Jan 2025",
    role:
      "Built with a teammate. I wrote the two-camera trigger logic, the YOLO11 TensorRT pipeline, the face detector and the serial protocol to the seat ECU, simplified the concurrency, and trained and compared the height and weight models.",
    metrics: [
      { value: "2", label: "RTSP cameras" },
      { value: "13", label: "features per frame" },
      { value: "60 s", label: "minimum gap between ECU sends" },
      { value: "On-device", label: "no cloud inference" },
    ],
    problem: [
      "Setting a seat well depends on the driver's height and weight. The system had to estimate both from cameras as the driver walks up to the car.",
      "All inference had to run inside the car, on a Jetson, and end as a signal the seat ECU already understands.",
    ],
    constraints: [
      "All inference on-device, on Jetson AGX Orin with JetPack 6.0.",
      "Several models per frame within a real-time budget.",
      "The ECU accepts only the vendor's serial frame.",
      "The seat must not keep moving while someone sits in it.",
    ],
    approach: [
      {
        heading: "Two cameras, one state machine",
        body: [
          "Camera 1 watches a person approach. When camera 2 sees a face in the driver seat, camera 1 pauses. The system sends once, then at most once every 60 s.",
        ],
      },
      {
        heading: "Features, then a tabular model",
        body: [
          "YOLO11 pose, segmentation and face models, Depth Anything V2 depth and face-mesh ratios give 13 features. CatBoost predicts height, and a second CatBoost model uses that height to predict weight.",
        ],
      },
      {
        heading: "TensorRT for the budget",
        body: [
          "The YOLO11 models and Depth Anything V2 run as TensorRT engines on the Orin. Depth was the slowest step before conversion.",
        ],
      },
      {
        heading: "Simpler concurrency",
        body: [
          "One loop reads both cameras through GStreamer and keeps every 4th frame at 512×512. It replaced a thread-per-camera pool that shared face-mesh state.",
        ],
      },
      {
        heading: "A serial protocol to the ECU's spec",
        body: [
          "I wrote the link to the seat ECU from the client's specification. Each value goes as a little-endian binary frame: start bytes 0x5AA5, a transaction type, a length, a type byte and the value, then a 16-bit sum checksum. Height and weight go as 2 frames at 460800 baud, and the code waits up to 1 s for the ECU's reply.",
        ],
      },
    ],
    results: [
      "Height and weight reach the ECU in the vendor's frame, and the seat sets itself.",
      "CatBoost beat XGBoost, Random Forest, an ANN and linear regression in the model comparison.",
      "The cabin camera also runs drowsiness (eye aspect ratio) and emotion checks for the in-car screen.",
    ],
    stack: [
      { group: "Vision", items: ["YOLO11", "Depth Anything V2", "MediaPipe Face Mesh", "DeepFace"] },
      { group: "ML", items: ["CatBoost", "scikit-learn"] },
      { group: "Edge", items: ["Jetson AGX Orin", "JetPack 6.0", "TensorRT", "GStreamer", "Docker"] },
      { group: "Hardware", items: ["PySerial", "RTSP IP cameras"] },
    ],
    repo: null,
    demo: null,
    repoNote: PRIVATE,
    featured: true,
  },
  {
    slug: "pitchme",
    title: "PitchMe: AI Sales-Call Rehearsal",
    kind: "Voice Agents · Multimodal · Personal project",
    oneLiner:
      "Rehearse a sales call with an AI buyer on a live voice and video call, then get a debrief that scores content, speech, voice and body language.",
    context: "Personal project",
    period: "Nov 2026",
    role: "Solo project: backend, AI buyer, review worker and the phone app.",
    metrics: [
      { value: "676", label: "backend and app tests in CI" },
      { value: "4", label: "review checks run at the same time" },
      { value: "50 / 20 / 15 / 15", label: "content, body, speech, voice weights" },
      { value: "10 days", label: "177 commits, 17 pull requests" },
    ],
    problem: [
      "On a real sales call, it is too late to fix a price quoted from memory, an objection with no answer ready or a pitch that runs too fast.",
      "I wanted a buyer who acts like the real one, and a review that says what to fix while there is still time.",
    ],
    constraints: [
      "The call must feel live, so the buyer has to hear, think and speak within a normal pause.",
      "A review takes minutes and must survive a server restart.",
      "Only the user's own lines get a score; the buyer's voice must never count against them.",
      "Each user's recordings and playbooks stay in that user's own storage folder.",
    ],
    approach: [
      {
        heading: "A buyer set up for each deal",
        body: [
          "The user names the prospect and company and picks the buyer's role, the deal stage and how hard they push back. The buyer agent joins a LiveKit room over WebRTC. It hears with Deepgram, thinks with an LLM on Groq and speaks with Deepgram, and LiveKit Egress records the call.",
        ],
      },
      {
        heading: "The review runs as a job",
        body: [
          "After the call, the API puts a review job on a Redis (RQ) queue. The worker runs the content, speech, voice and body-language checks at the same time and reports each stage, and the app polls every 3 s to show it.",
        ],
      },
      {
        heading: "Content checked against the playbook",
        body: [
          "An LLM judge marks each buyer question as handled, weak, dodged, inaccurate or not in the playbook (a PDF, PowerPoint, Word or text upload). Each stronger answer names its source, and the app can play it back in a clone of the user's voice.",
        ],
      },
      {
        heading: "Delivery from the recording",
        body: [
          "Speech uses the Whisper transcript (pace, pauses, filler words), voice uses Praat (pitch, volume, jitter, shimmer) and body language uses MediaPipe pose and face landmarks. The worker finds the buyer's lines in the recording and scores only the user's. A dimension that cannot be scored says why, and the others share its weight.",
        ],
      },
    ],
    results: [
      "The backend and the app are complete, with 576 backend tests and 100 app tests that CI runs on every pull request.",
      "A test checks that the AI code never imports the server code, and every upload is checked against the user's own folder.",
      "Still to do: a full live call on a phone in a development build, and a debrief with a cloned voice end to end.",
    ],
    stack: [
      { group: "Real time", items: ["LiveKit", "livekit-agents", "WebRTC", "Silero VAD"] },
      { group: "AI", items: ["Deepgram Nova-3", "Groq (Whisper, LLM)", "Praat", "MediaPipe"] },
      { group: "Backend", items: ["FastAPI", "PostgreSQL", "Redis + RQ", "MinIO (S3)", "Alembic"] },
      { group: "App", items: ["Expo", "React Native", "TypeScript"] },
      { group: "Quality", items: ["pytest", "Jest", "GitHub Actions"] },
    ],
    repo: "https://github.com/krishnapriyarajeev/pitchme",
    demo: null,
    repoNote: null,
    featured: true,
  },
  {
    slug: "monocular-depth-estimation",
    title: "Monocular Depth Estimation",
    kind: "Computer Vision · Personal project",
    oneLiner:
      "Estimates how far each object is from a single RGB camera by fusing YOLOv5 detections with MiDaS depth maps.",
    context: "Personal project",
    period: "Aug 2023",
    role: "Solo project, built to learn depth estimation outside work.",
    metrics: [
      { value: "1", label: "RGB camera, no stereo" },
      { value: "< 10 m", label: "working range" },
      { value: "2", label: "models fused per frame" },
      { value: "Live", label: "runs on video" },
    ],
    problem: [
      "Distance usually needs stereo cameras or a depth sensor. I wanted to see how far one ordinary camera can go.",
    ],
    constraints: [
      "One RGB frame only.",
      "It must work across scene types and resolutions.",
    ],
    approach: [
      {
        heading: "Detect, then measure",
        body: [
          "YOLOv5 finds the objects. MiDaS estimates a depth map for the same frame. The pipeline reads the depth inside each box and turns it into a distance for each object.",
        ],
      },
    ],
    results: ["Per-object distance estimates under 10 m across scene types and resolutions."],
    stack: [{ group: "Vision", items: ["YOLOv5", "MiDaS", "PyTorch", "OpenCV"] }],
    repo: "https://github.com/krishnapriyarajeev/Monocular_Depth_Estimation",
    demo: null,
    repoNote: null,
    featured: false,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
