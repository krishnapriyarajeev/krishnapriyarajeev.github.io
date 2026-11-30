/*
 * The two resume tracks, transcribed from the Markdown resumes in the
 * personal resume repo (resume/resume_agentic-backend.md and resume_cv-ml.md).
 * Client names are anonymized for the public site; the phone number is left out.
 */

export type ResumeEntry = {
  title: string;
  stack: string;
  points: string[];
  /** Slug of the matching case study on /projects/, if there is one. */
  caseStudy?: string;
  /** Public repository, for personal projects. */
  href?: string;
};

export type ResumeTrack = {
  slug: "agentic-backend" | "cv-ml";
  path: string;
  tab: string;
  headline: string;
  summary: string;
  skills: { group: string; items: string }[];
  entries: ResumeEntry[];
  personal: ResumeEntry[];
  pdf: string;
};

export const employer = {
  title: "Associate Software Engineer",
  company: "KeyValue Software Systems",
  period: "Jul 2024 – Present",
  location: "Kochi, India",
};

export const resumeEducation = {
  degree: "Bachelor of Technology (Hons.), Computer Science and Engineering",
  school: "TKM College of Engineering, Kollam",
  period: "Aug 2020 – May 2024",
  grade: "CGPA: 8.91",
};

export const resumeTracks: ResumeTrack[] = [
  {
    slug: "agentic-backend",
    path: "/resume/",
    tab: "LLM Agents & Backend",
    headline: "AI Engineer · LLM Agents & Backend",
    summary:
      "AI engineer with about 2 years of experience shipping production LLM agents and the backend and data systems they run on: an NL-to-SQL analytics agent, a LangGraph shopping assistant for a Fortune 5 retailer, and LLM document extraction for a healthcare platform. Earlier, built computer vision systems on NVIDIA Jetson and AWS SageMaker.",
    skills: [
      {
        group: "LLM & Agents",
        items:
          "LangGraph, Agno, OpenAI Agents SDK, tool-calling and ReAct agents, RAG, NL-to-SQL, embeddings and hybrid retrieval (pgvector, Qdrant), structured output (Pydantic/Zod), LLM evals, MCP",
      },
      {
        group: "Languages & Backend",
        items: "Python, TypeScript, SQL; FastAPI, NestJS, GraphQL, REST, SSE, TypeORM; React, ECharts",
      },
      {
        group: "Data & Distributed Systems",
        items:
          "BigQuery, PostgreSQL, Redis, Pub/Sub, Dataflow (Apache Beam, streaming), AWS SQS (DLQs, worker pools), sqlglot, idempotent ingestion",
      },
      {
        group: "Cloud & Infra",
        items: "GCP (Cloud SQL, Vertex AI), AWS (S3, EC2, SageMaker), Docker, GitHub Actions; pytest, Jest",
      },
      {
        group: "Computer Vision & ML",
        items: "PyTorch, YOLO11, RF-DETR, TensorRT, ONNX, Triton, NVIDIA Jetson",
      },
    ],
    entries: [
      {
        title: "Conversational Analytics Agent (NL-to-SQL)",
        stack: "Python, Agno, FastAPI, sqlglot, BigQuery, pgvector, MCP, ECharts",
        caseStudy: "conversational-analytics-agent",
        points: [
          "Worked on an AI creative platform's conversational analytics agent (Agno, FastAPI, sqlglot, BigQuery), built to replace its legacy BI dashboards: plain-English questions become guarded SQL with tables, 17 chart types and daily-refreshed dashboards, plus an MCP server for the platform's chat assistant.",
          "Built SQL safety layers: column-sensitivity tags (blocked, aggregate-only) tracked through CTEs, subqueries and UNIONs, client scope the model cannot widen, and a 5 GB approval step bound to a hash of the exact query.",
          "Built verified-query retrieval (embeddings plus full text with rank fusion; hit@3 0.83 → 0.98 on 128 labelled questions), the ECharts chart layer and dashboard widgets, and a 122-question widget eval suite (rows, chart, LLM judge).",
        ],
      },
      {
        title: "LLM Shopping Assistant for a Fortune 5 Healthcare Retailer",
        stack: "Python, FastAPI, LangGraph, Redis, PostgreSQL, Pub/Sub, Dataflow, BigQuery",
        caseStudy: "agent-observability-platform",
        points: [
          "Worked on the retailer's production shopping assistant (FastAPI, LangGraph workflows on its internal agent platform, Redis sessions, RAG over reviews in Qdrant): intent routing, ReAct tool loops for inventory and purchase, and add-to-cart; added the live price tool and a deterministic comparison table with no LLM call at request time.",
          "Built the data pipelines behind it: a Dataflow step that derives 4–5 comparison factors per category and per-product values with Vertex AI Gemini, and idempotent review ingestion (status checks, upserts) into PostgreSQL and Qdrant.",
          "Built the observability stack: the agent's log format, a streaming Dataflow job (Pub/Sub, per-request session windows) writing raw logs to BigQuery and 5 analytics tables to Cloud SQL, replacing a Cloud Run ingestor that hit BigQuery quota limits, and a Streamlit dashboard.",
        ],
      },
      {
        title: "Preventive-Health Clinic Platform: LLM Document Extraction",
        stack: "TypeScript, NestJS, GraphQL, TypeORM, PostgreSQL, AWS SQS, Claude, Zod",
        caseStudy: "clinic-document-extraction",
        points: [
          "Worked on the NestJS/GraphQL backend of a preventive-health clinic platform (SQS workers, PII masking, LLM extraction from lab reports); built case-sheet extraction from consultation transcripts with a Zod schema built per call from the live question catalog, plus checks that drop answers that leak PII, miss required fields or fall outside a scale.",
        ],
      },
      {
        title: "Large-Scale Document Collection Pipeline (Internal R&D)",
        stack: "Python, asyncio, aiohttp, multiprocessing, Playwright, AWS S3, Docker",
        caseStudy: "legal-dataset-pipeline",
        points: [
          "Built a 4-stage pipeline that harvested 16.5M document links from IndianKanoon and collected court judgments and legislation for continued pretraining of a legal small language model: multi-process asyncio harvesting with date-window splitting past a 400-result cap, rate limiting, checkpointed S3 uploads and Slack alerts, in Docker on AWS and GCP.",
        ],
      },
      {
        title: "Earlier: Computer Vision & Edge AI",
        stack: "Python, YOLO11, RF-DETR, TensorRT, Triton, NVIDIA Jetson, AWS SageMaker, MLflow",
        caseStudy: "smart-seating-edge-ai",
        points: [
          "Built an ADAS smart-seating proof of concept on NVIDIA Jetson AGX Orin (YOLO11, Depth Anything V2, CatBoost, TensorRT; serial link to the seat ECU) and a vehicle pose classifier with 3 SageMaker pipelines; worked on a security robot's luggage-detection module, building datasets and YOLO11 / RF-DETR benchmarks, serving RF-DETR on Triton.",
        ],
      },
    ],
    personal: [],
    pdf: "/resume/krishnapriya-rajeev-resume-agentic-backend.pdf",
  },
  {
    slug: "cv-ml",
    path: "/resume/cv-ml/",
    tab: "Computer Vision & ML",
    headline: "AI Engineer · Computer Vision & Machine Learning",
    summary:
      "AI engineer with about 2 years of experience taking computer vision and ML systems from data to deployment: TensorRT inference on NVIDIA Jetson, detector datasets and benchmarks (YOLO11, RF-DETR) with models served on Triton, and training pipelines on AWS SageMaker. Also ships production LLM agents and the GCP data pipelines they run on.",
    skills: [
      {
        group: "Computer Vision & Edge AI",
        items:
          "YOLO11 (detection, segmentation, pose), RF-DETR, ByteTrack/DeepSORT, Depth Anything V2, MediaPipe, OpenCV, TensorRT, ONNX, CoreML, Triton, NVIDIA Jetson AGX Orin (GStreamer)",
      },
      {
        group: "ML & Data",
        items:
          "PyTorch, scikit-learn, CatBoost, XGBoost, TensorFlow/Keras, MLflow, SageMaker Pipelines, Label Studio",
      },
      {
        group: "LLM & Agents",
        items: "LangGraph, RAG, tool calling, NL-to-SQL, embeddings, structured output, LLM evals, pgvector",
      },
      {
        group: "Languages & Cloud",
        items:
          "Python, SQL, TypeScript; AWS (S3, EC2, Kinesis Video Streams), GCP (BigQuery, Dataflow, Pub/Sub, Cloud SQL, Vertex AI), FastAPI, PostgreSQL, Redis, Docker",
      },
    ],
    entries: [
      {
        title: "Vehicle Pose & View Classification for Dealership Image Capture",
        stack: "Python, YOLO11-pose, PyTorch, Label Studio, AWS SageMaker Pipelines, MLflow, ONNX, CoreML",
        caseStudy: "vehicle-pose-classification",
        points: [
          "Built a vehicle pose and view classifier: YOLO11-pose (vehicle box plus 4 wheel keypoints) and a geometric validator for 5 views plus 3 mirrored, replacing a segmentation heuristic; 99.5% correct view class on 735 validation vehicles.",
          "Built 3 AWS SageMaker pipelines (S3 ingestion, Label Studio export to YOLO labels, GPU training with test-split evaluation, ONNX/CoreML export, MLflow registry); model pre-annotation in Label Studio let reviewers check 574 production images at a median 16.5 s each.",
        ],
      },
      {
        title: "Edge AI & Video Analytics: ADAS Smart Seating and Robot Luggage Detection",
        stack: "Python, YOLO11, RF-DETR, CatBoost, TensorRT, Triton, GStreamer, NVIDIA Jetson AGX Orin",
        caseStudy: "smart-seating-edge-ai",
        points: [
          "Built a two-camera ADAS smart-seating proof of concept on NVIDIA Jetson AGX Orin with a teammate: pose, segmentation, face and depth features (YOLO11, MediaPipe Face Mesh, Depth Anything V2) feed CatBoost height and weight models whose output goes to the seat ECU over serial, with TensorRT engines and GStreamer RTSP ingest.",
          "Trained the height and weight models on handcrafted pose, depth and face-ratio features; compared XGBoost, CatBoost, Random Forest, ANN and linear regression, and shipped CatBoost.",
          "Worked on a security robot's unattended-luggage module (Kinesis Video Streams → detection → ByteTrack/DeepSORT tracking → dwell-time rules → alerts): built its datasets (a cleaned 301K-image foundation set, a 4-class robot-camera set), tuned YOLO11 (100 trials), and trained RF-DETR to 0.80 mAP50, served on Triton (ONNX).",
        ],
      },
      {
        title: "Fortune 5 Healthcare Retailer: Retail Vision PoCs and LLM Shopping Assistant",
        stack: "Python, Ultralytics YOLO, TensorFlow/Keras, OpenCV, LangGraph, Dataflow, BigQuery",
        caseStudy: "agent-observability-platform",
        points: [
          "Prototyped 2 retail vision PoCs on public data: pill-to-NDC matching (YOLO detector at 0.91 mAP50, EfficientNetV2M embeddings and cosine retrieval over 7,666 pills, so new pills need no retraining) and empty-shelf detection.",
          "Worked on the retailer's production LangGraph shopping assistant: added the live price tool and a deterministic comparison, and built the comparison-factor and review-ingestion pipelines and a Pub/Sub → Dataflow → BigQuery / Cloud SQL log pipeline with a Streamlit dashboard.",
        ],
      },
      {
        title: "Conversational Analytics Agent (NL-to-SQL)",
        stack: "Python, Agno, FastAPI, sqlglot, BigQuery, pgvector, Vertex AI, ECharts",
        caseStudy: "conversational-analytics-agent",
        points: [
          "Worked on an AI creative platform's NL-to-SQL analytics agent over BigQuery (Agno, FastAPI, sqlglot): guarded SQL, charts, dashboards and an MCP server; built its column-sensitivity guard, client scope and soft-cap approval.",
        ],
      },
    ],
    personal: [
      {
        title: "Monocular Depth Estimation",
        stack: "YOLOv5, MiDaS, PyTorch, OpenCV",
        caseStudy: "monocular-depth-estimation",
        href: "https://github.com/krishnapriyarajeev/Monocular_Depth_Estimation",
        points: [
          "Built a real-time pipeline that estimates per-object distance from a single RGB frame by fusing YOLOv5 detections with MiDaS depth maps, with accurate predictions under 10 m across scene types and resolutions.",
        ],
      },
    ],
    pdf: "/resume/krishnapriya-rajeev-resume-cv-ml.pdf",
  },
];

export const resumeTrack = (slug: ResumeTrack["slug"]) =>
  resumeTracks.find((t) => t.slug === slug)!;
