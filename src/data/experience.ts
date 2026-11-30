/*
 * Role timeline for /experience/. Facts come from the resume content bank
 * (personal resume repo, section 6 "Project deep context"); client names are
 * anonymized the same way as in projects.ts.
 */

export type Role = {
  title: string;
  project: string;
  client: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
  /** Slug of the matching case study on /projects/, if there is one. */
  caseStudy?: string;
};

export const experience: Role[] = [
  {
    title: "Conversational Analytics Agent (NL-to-SQL)",
    project: "Guarded NL-to-SQL agent",
    client: "Client: an AI marketing-creative platform",
    period: "Sep 2026 – Present",
    summary:
      "An agent that answers plain-English questions from a BigQuery warehouse, built to replace a legacy BI tool: guarded SQL, 17 chart types, daily-refreshed dashboards and an MCP server for the platform's chat assistant. One of 3 developers.",
    points: [
      "Built column-sensitivity tags (blocked, aggregate-only) tracked through CTEs, subqueries and UNIONs, so an aggregate-only column can feed counts and joins but never reaches the output.",
      "Built client scope that the model cannot widen, and a 5 GB approval step bound to a hash of the exact SQL and parameters.",
      "Built verified-query retrieval with full text, embeddings and rank fusion; hit@3 rose from 0.83 to 0.98 on 128 labelled questions.",
      "Moved charts from Vega to ECharts (17 types) and wrote a 122-question widget eval suite that scores rows, chart choice and an LLM judge.",
    ],
    tags: ["Agno", "FastAPI", "sqlglot", "BigQuery", "pgvector", "MCP", "ECharts"],
    caseStudy: "conversational-analytics-agent",
  },
  {
    title: "LLM Document Extraction",
    project: "LLM document pipelines",
    client: "Client: a preventive-health clinic platform",
    period: "Aug 2026 – Oct 2026",
    summary:
      "Backend developer on the NestJS GraphQL service of a preventive-health clinic: SQS workers mask, classify and extract lab reports and consultation transcripts with LLMs. Team of about 8.",
    points: [
      "Built case-sheet extraction from consultation transcripts with a Zod schema built on each call from the live question catalog, then code checks that drop answers that leak PII, miss required fields or fall outside a scale.",
      "Made classification the only source of a report's vendor and date: a missing date retries once, then fails with a clear status instead of each extractor guessing.",
      "Added 7 biomarker ratios, a dedicated Lp(a) unit conversion, and prescription vitals in versioned JSON with partial merge.",
    ],
    tags: ["NestJS", "GraphQL", "TypeORM", "PostgreSQL", "AWS SQS", "Claude", "Zod"],
    caseStudy: "clinic-document-extraction",
  },
  {
    title: "Pharma Campaign Intelligence",
    project: "Streamlit data workspace",
    client: "Internal accelerator",
    period: "Jun 2026 – Jul 2026",
    summary:
      "A prototype workspace for pharma marketing teams that pulls 10 free public data sources into 7 analysis pages. Only developer.",
    points: [
      "Wrote 10 connectors (ClinicalTrials.gov, openFDA, FAERS, Europe PMC, GDELT, SEC EDGAR and others) with retries, behind SQLAlchemy models on SQLite.",
      "Covered the connectors with 27 offline tests that use saved fixtures and no network.",
    ],
    tags: ["Python", "Streamlit", "SQLAlchemy", "pandas"],
    caseStudy: "pharma-campaign-intelligence",
  },
  {
    title: "LLM Shopping Assistant: Data and Observability",
    project: "Retail shopping assistant",
    client: "Client: a Fortune 5 US healthcare retailer",
    period: "Jan 2026 – Jul 2026",
    summary:
      "A production LangGraph shopping assistant on the retailer's product pages. I worked on the agent's tools, the data pipelines behind it, and the streaming log pipeline and dashboard that observe it.",
    points: [
      "Added the live price tool and a deterministic comparison table that needs no LLM call at request time.",
      "Built a Dataflow job that derives 4–5 comparison factors per category and per-product values with Vertex AI Gemini, replacing a 333-line comparison prompt.",
      "Built idempotent review ingestion (status state machine, primary-key upserts) into PostgreSQL and Qdrant; a QA audit of 965,869 rows found no duplicates.",
      "Built the streaming Dataflow log pipeline (Pub/Sub, per-request session windows) that writes raw events to BigQuery and 5 analytics tables to Cloud SQL, replacing a Cloud Run ingestor that hit BigQuery quotas.",
      "Wrote the agent's log contract (node prefix, TOOL_* events, a pre-Pub/Sub filter) and most of the 6-tab Streamlit dashboard.",
    ],
    tags: ["LangGraph", "FastAPI", "Pub/Sub", "Dataflow", "BigQuery", "Cloud SQL", "Streamlit"],
    caseStudy: "agent-observability-platform",
  },
  {
    title: "Retail Computer Vision PoCs",
    project: "Pharmacy and retail vision",
    client: "Client: a Fortune 5 US healthcare retailer",
    period: "Jan 2026",
    summary: "Two quick computer vision proofs of concept on public data, built to show stakeholders what was possible.",
    points: [
      "Pill-to-NDC matching: a YOLO detector (0.91 mAP50) finds each pill, and EfficientNetV2M embeddings with cosine retrieval over 7,666 reference pills match it, so new pills need no retraining.",
      "Empty-shelf detection that flags gaps on retail shelves.",
    ],
    tags: ["Ultralytics YOLO", "TensorFlow/Keras", "OpenCV", "Embeddings"],
  },
  {
    title: "Vehicle Pose and View Classification",
    project: "Dealership image capture",
    client: "Client: a dealership imaging company",
    period: "Oct 2025 – Jan 2026",
    summary:
      "A model and validator that check a car is at the requested angle before a dealership photo is taken. Only developer.",
    points: [
      "Replaced a segmentation heuristic with YOLO11-pose (vehicle box plus 4 wheel keypoints) and a geometric validator for 5 views plus 3 mirrored; 731 of 735 validation vehicles got the correct view class.",
      "Built 3 SageMaker pipelines: S3 ingestion, Label Studio export to YOLO labels, and GPU training with test-split evaluation, ONNX and CoreML export and an MLflow registry.",
      "Set up model pre-annotation in Label Studio, so reviewers checked 574 production images at a median of 16.5 s each.",
    ],
    tags: ["YOLO11-pose", "PyTorch", "Label Studio", "SageMaker Pipelines", "MLflow", "CoreML"],
    caseStudy: "vehicle-pose-classification",
  },
  {
    title: "Expert-Opinion RAG",
    project: "Go-to-market expert network",
    client: "Client: a go-to-market expert-network startup",
    period: "Oct 2025",
    summary:
      "A LangGraph pipeline that turns a business question into ranked opinions from matching experts, run from SQS and returned by webhook. Contributor on the expert-opinion graph.",
    points: [
      "Worked on query refinement, the merged query expander, judge-score sorting and the webhook payload.",
      "Built a local test kit with ElasticMQ and saved sends for 9 message types.",
    ],
    tags: ["LangGraph", "Qdrant", "FastAPI", "AWS SQS"],
    caseStudy: "expert-network-rag",
  },
  {
    title: "Unattended Luggage Detection",
    project: "Security robot video analytics",
    client: "Client: a security-robotics company",
    period: "Feb 2025 – Sep 2025",
    summary:
      "A module in a cloud video-analytics engine that tracks people and bags in a robot's camera stream and alerts when a bag is left alone. I owned the data, training, benchmarks and Triton serving; the engine logic and trackers are the team's.",
    points: [
      "Built a cleaned 301K-image, 21-class foundation set and a 4-class robot-camera set (person, backpack, handbag, suitcase).",
      "Tuned YOLO11 over 100 trials and trained RF-DETR to 0.80 mAP50 for fewer false alarms.",
      "Served RF-DETR from NVIDIA Triton with the ONNX Runtime backend over gRPC.",
    ],
    tags: ["YOLO11", "RF-DETR", "ByteTrack", "DeepSORT", "Triton", "Kinesis Video Streams"],
    caseStudy: "unattended-luggage-detection",
  },
  {
    title: "Legal Corpus Collection",
    project: "Data for legal SLM pretraining",
    client: "Internal R&D",
    period: "May 2025 – Jun 2025",
    summary:
      "A 4-stage pipeline that collected court judgments and legislation for continued pretraining of a legal small language model. Main author (46 of 55 commits).",
    points: [
      "Harvested 16.5M unique document links from a source that lists 32.6M documents, with 4 stages joined by JSON files so any stage can re-run alone.",
      "Beat the site's 400-result search cap by splitting busy years into months, weeks and days.",
      "Ran 14 processes with asyncio inside each, behind a token bucket of 2 requests per second.",
      "Added checkpoints, re-runnable failure files, per-document S3 upload and Slack monitoring, in Docker on AWS EC2 and a GCP VM.",
    ],
    tags: ["asyncio", "aiohttp", "multiprocessing", "Playwright", "AWS S3", "Docker"],
    caseStudy: "legal-dataset-pipeline",
  },
  {
    title: "Smart Seating for ADAS Vehicles",
    project: "Edge AI on NVIDIA Jetson AGX Orin",
    client: "Proof of concept for an automotive client",
    period: "Nov 2024 – Jan 2025",
    summary:
      "A two-camera vision pipeline on a Jetson AGX Orin that estimates a driver's height and weight and sends them to the seat ECU over serial. Built with a teammate.",
    points: [
      "Wrote the two-camera trigger logic: the cabin camera pauses the approach camera once a driver sits down, and the seat is set once, then at most once every 60 s.",
      "Built the YOLO11 TensorRT pipeline and face detector; Depth Anything V2 also runs as a TensorRT engine.",
      "Trained the CatBoost height and weight models on 13 pose, depth and face-ratio features, after comparing XGBoost, Random Forest, an ANN and linear regression.",
      "Replaced a thread-per-camera pool with one GStreamer loop that keeps every 4th frame at 512×512.",
    ],
    tags: ["Jetson AGX Orin", "TensorRT", "YOLO11", "Depth Anything V2", "CatBoost", "GStreamer", "PySerial"],
    caseStudy: "smart-seating-edge-ai",
  },
];
