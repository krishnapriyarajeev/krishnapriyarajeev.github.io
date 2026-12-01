/*
 * The two resume tracks, transcribed from the 1-page HTML resumes in the
 * personal resume repo (resume/Krishnapriya_Rajeev_Resume_agentic-backend.html
 * and ..._cv-ml.html, 2026-11-23). The stack lines come from the full-content
 * versions in applications/2026-11/ and show on the web page only; the PDF
 * hides them, like the compact resume.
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

/* The same 3 personal projects close both tracks. */
const personal: ResumeEntry[] = [
  {
    title: "PitchMe: AI Sales-Call Rehearsal App",
    stack: "Python, FastAPI, LiveKit Agents, Deepgram, Groq, MediaPipe, Praat, Redis/RQ, PostgreSQL",
    caseStudy: "pitchme",
    href: "https://github.com/krishnapriyarajeev/pitchme",
    points: [
      "Built an app to rehearse sales calls: a live voice and video call with an AI buyer, then an LLM judge scores the call against the user's playbook, plus speech, voice and body language from the recording.",
    ],
  },
  {
    title: "Expert Twin: Grounded RAG Agent",
    stack: "Python, LangGraph, Qdrant, FastAPI",
    points: [
      "Built a RAG agent that answers as a named expert using only that expert's documents (hybrid retrieval: dense + BM25 with RRF, then reranking). Cites its sources, declines when they do not cover the question, and has evals for grounding.",
    ],
  },
  {
    title: "Monocular Depth Estimation",
    stack: "YOLOv5, MiDaS, PyTorch, OpenCV",
    caseStudy: "monocular-depth-estimation",
    href: "https://github.com/krishnapriyarajeev/Monocular_Depth_Estimation",
    points: [
      "Built a real-time pipeline that estimates per-object distance from a single RGB frame by fusing YOLOv5 detections with MiDaS depth maps, with accurate predictions under 10 m across scene types and resolutions.",
    ],
  },
];

export const resumeTracks: ResumeTrack[] = [
  {
    slug: "agentic-backend",
    path: "/resume/",
    tab: "LLM Agents & Backend",
    headline: "AI Engineer · LLM Agents & Backend",
    summary:
      "AI Engineer with 2+ years of experience in LLM agents, backend services and GCP data pipelines. Now building an AI marketing platform's analytics agent, which turns plain-English questions into SQL and charts on BigQuery. Earlier: a production LLM shopping assistant for a Fortune 5 US healthcare retailer and real-time vision on NVIDIA Jetson.",
    skills: [
      {
        group: "Agents",
        items: "LangGraph, Agno, OpenAI Agents SDK, MCP, tool-calling agents, NL-to-SQL",
      },
      {
        group: "RAG & Retrieval",
        items: "hybrid retrieval, embeddings, pgvector, Qdrant",
      },
      {
        group: "LLM Quality & Safety",
        items:
          "structured output (Pydantic/Zod), guardrails, human-in-the-loop approval, PII masking, LLM evals",
      },
      {
        group: "Languages & Backend",
        items: "Python, TypeScript, SQL, FastAPI, NestJS, GraphQL, PostgreSQL, Redis, sqlglot, pytest",
      },
      {
        group: "Cloud & Data Engineering",
        items:
          "GCP (BigQuery, streaming Dataflow/Apache Beam, Pub/Sub, Cloud SQL, Vertex AI), AWS (S3, EC2, SQS, SageMaker), Docker, Git, GitHub Actions (CI/CD)",
      },
      {
        group: "Computer Vision & ML",
        items: "PyTorch, Ultralytics YOLO, RF-DETR, TensorRT/ONNX, Triton Inference Server, NVIDIA Jetson",
      },
    ],
    entries: [
      {
        title: "Conversational Analytics Agent (NL-to-SQL)",
        stack: "Python, Agno, FastAPI, sqlglot, BigQuery, pgvector, MCP, ECharts",
        caseStudy: "conversational-analytics-agent",
        points: [
          "Built a conversational analytics agent to replace an AI marketing platform's legacy BI dashboards: users ask in plain English and get charts, tables and dashboards from BigQuery.",
          "Runs as a sub-agent of the platform's chat assistant and calls a TypeScript data service over MCP; answers render in 17 chart types.",
          "Added query guardrails: sensitive columns blocked or aggregate-only, row access by user permission, a BigQuery dry run on every query, user approval above 5 GB, and daily scan limits.",
          "Made the agent look up reviewed queries before it writes new SQL; the right one is in the top 3 for 98% of 128 test questions (83% with keyword search).",
          "Wrote a 122-question eval suite that grades the data, the chart and the written answer; cut data tool time per question by 22–32%.",
        ],
      },
      {
        title: "LLM Shopping Assistant for a Fortune 5 Healthcare Retailer",
        stack: "Python, FastAPI, LangGraph, Redis, PostgreSQL, Qdrant, Pub/Sub, Dataflow, BigQuery",
        caseStudy: "agent-observability-platform",
        points: [
          "Built the production shopping assistant on the retailer's product pages: it answers product questions (details, reviews, coupons, store stock) and adds items to the cart.",
          "Wired it with LangGraph and FastAPI: a router picks the flow, agent loops call the retailer's APIs for stock and purchase, and RAG covers the product reviews.",
          "Added a live price tool and a product comparison table; a Dataflow job precomputes 4–5 comparison points per category with Gemini, so comparing needs no LLM call at request time.",
          "Set up review ingestion and the RAG system around it: 965K product reviews in PostgreSQL and Qdrant, searched by the assistant for review questions.",
          "Built logging and monitoring: a streaming Dataflow job (Pub/Sub to BigQuery and Cloud SQL, about 3M agent log events a day) and a Streamlit dashboard for errors, traces and add-to-cart counts.",
        ],
      },
      {
        title: "Large-Scale Document Collection Pipeline (Internal R&D)",
        stack: "Python, asyncio, aiohttp, Playwright, AWS S3, Docker",
        caseStudy: "legal-dataset-pipeline",
        points: [
          "Led and built a multi-process, async scraper that collected 20M+ Indian legal documents to pretrain a small language model.",
          "Split the work into 4 stages with hierarchical JSON storage; any stage reruns from its failure file. The site caps a search at 400 results, so busy years are split into months, weeks and days.",
          "Ran 14 processes in parallel with adaptive rate limiting, user-agent rotation, automated 403 recovery and retries; incremental S3 uploads with checkpoints, Slack alerts, Docker on EC2, GCP and Azure.",
        ],
      },
      {
        title: "Earlier: Computer Vision & Edge AI",
        stack: "Python, Ultralytics YOLO, RF-DETR, TensorRT, Triton, NVIDIA Jetson, AWS SageMaker",
        caseStudy: "smart-seating-edge-ai",
        points: [
          "Led and built a vehicle pose and view classifier (Ultralytics YOLO-pose; right view for 99.5% of 735 validation vehicles), trained through 3 AWS SageMaker pipelines with MLflow.",
          "Built an ADAS smart-seating product on NVIDIA Jetson AGX Orin: height and weight models, TensorRT inference, serial link to the seat ECU.",
          "Built unattended-luggage detection for a security robot: dataset audits, hyperparameter tuning, Ultralytics YOLO vs. RF-DETR (0.80 mAP50), Triton Inference Server with ONNX/TensorRT.",
        ],
      },
    ],
    personal,
    pdf: "/resume/krishnapriya-rajeev-resume-agentic-backend.pdf",
  },
  {
    slug: "cv-ml",
    path: "/resume/cv-ml/",
    tab: "Computer Vision & ML",
    headline: "AI Engineer · Computer Vision & Machine Learning",
    summary:
      "AI Engineer with 2+ years of experience in computer vision, edge AI and LLM agents. Shipped real-time vision on NVIDIA Jetson and training pipelines on AWS SageMaker; now building an NL-to-SQL analytics agent for an AI marketing platform on GCP.",
    skills: [
      {
        group: "Computer Vision & Edge AI",
        items:
          "Ultralytics YOLO (detection/segmentation/pose), RF-DETR, ByteTrack/DeepSORT, Depth Anything V2, MediaPipe, OpenCV, TensorRT/ONNX, CoreML, Triton Inference Server, NVIDIA Jetson (GStreamer)",
      },
      {
        group: "ML & MLOps",
        items:
          "PyTorch, scikit-learn, pandas, NumPy, CatBoost, XGBoost, TensorFlow/Keras, MLflow (model registry), AWS SageMaker, Label Studio",
      },
      {
        group: "LLM & Agents",
        items:
          "LangGraph, RAG (hybrid retrieval), tool-calling agents, NL-to-SQL, structured output (Pydantic/Zod), embeddings, LLM evals, pgvector, Qdrant",
      },
      {
        group: "Languages, Cloud & Backend",
        items:
          "Python, SQL, TypeScript, GCP (BigQuery, Dataflow, Pub/Sub, Cloud SQL, Vertex AI), AWS (S3, EC2, Kinesis Video Streams), FastAPI, PostgreSQL, Redis, Docker, Git, GitHub Actions (CI/CD)",
      },
    ],
    entries: [
      {
        title: "Vehicle Pose & View Classification for Dealership Image Capture",
        stack: "Python, Ultralytics YOLO pose, PyTorch, Label Studio, AWS SageMaker Pipelines, MLflow, ONNX, CoreML",
        caseStudy: "vehicle-pose-classification",
        points: [
          "Led and built a pose and view classifier that checks a car's alignment before image capture: an Ultralytics YOLO-pose model finds the vehicle and its 4 wheel keypoints, and a geometric validator on those keypoints checks 8 views. Replaced a segmentation-mask method; right view for 99.5% of 735 validation vehicles.",
          "Fed model predictions into Label Studio for manual review, which cut manual annotation effort by 80–90%.",
          "Packaged training as 3 AWS SageMaker pipelines (S3 ingestion → preprocessing → training → evaluation → model registry) with MLflow tracking and ONNX/CoreML export, so the dataset keeps growing with little manual work.",
        ],
      },
      {
        title: "Edge AI & Video Analytics: ADAS Smart Seating and Robot Luggage Detection",
        stack: "Python, Ultralytics YOLO, RF-DETR, CatBoost, TensorRT, Triton, GStreamer, NVIDIA Jetson AGX Orin",
        caseStudy: "smart-seating-edge-ai",
        points: [
          "Built a two-camera ADAS smart-seating product on NVIDIA Jetson AGX Orin: estimates a person's height and weight from video and sends them to the seat ECU, which sets the seat.",
          "Trained the height and weight models: cleaned the data, engineered features from pose, depth and face ratios (Ultralytics YOLO, Depth Anything V2, MediaPipe Face Mesh), compared XGBoost, CatBoost, Random Forest, ANN and linear regression, and shipped CatBoost.",
          "Built the on-device inference: person detection, facial landmarks, drowsiness and emotion recognition, multi-threaded multi-camera handling, TensorRT conversion, custom GStreamer (CPU/GPU) RTSP pipelines.",
          "Wrote the serial link to the seat ECU to the client's spec: little-endian binary frames with a checksum, over PySerial.",
          "Built unattended-luggage detection for a security robot inside the existing video analytics engine: Kinesis Video Streams in, people and bags detected and tracked (ByteTrack/DeepSORT), alert when a bag has nobody near it for 5 s.",
          "Put together the datasets: a 4-class robot-camera set (1,330 images, 6,516 boxes) and a 301K-image foundation set, audited for mislabeling, class imbalance and wrong class mappings, with orphan and corrupt files removed.",
          "Tuned Ultralytics YOLO over 100 trials and benchmarked it against RF-DETR (0.75 vs. 0.80 mAP50); deployed on Triton Inference Server with ONNX/TensorRT.",
        ],
      },
      {
        title: "Fortune 5 Healthcare Retailer: Retail Vision PoCs and LLM Shopping Assistant",
        stack: "Python, Ultralytics YOLO, TensorFlow/Keras, OpenCV, LangGraph, Dataflow, BigQuery",
        caseStudy: "agent-observability-platform",
        points: [
          "Prototyped 2 retail vision PoCs on public data: pill matching (Ultralytics YOLO detector at 0.91 mAP50, EfficientNetV2M embeddings, search over 7,666 reference pills) and empty-shelf detection with email and webhook alerts past a set threshold.",
          "Built the retailer's production LangGraph shopping assistant: live price tool, product comparison table, review ingestion with RAG, and a streaming log pipeline (Pub/Sub, Dataflow, BigQuery) at about 3M events a day with a Streamlit dashboard.",
        ],
      },
      {
        title: "Conversational Analytics Agent (NL-to-SQL)",
        stack: "Python, Agno, FastAPI, sqlglot, BigQuery, pgvector, Vertex AI, ECharts",
        caseStudy: "conversational-analytics-agent",
        points: [
          "Built an AI marketing platform's NL-to-SQL analytics agent on BigQuery, a sub-agent of its chat assistant, with query guardrails, cost limits and evals; finds the right reviewed query in the top 3 for 98% of 128 test questions.",
        ],
      },
    ],
    personal,
    pdf: "/resume/krishnapriya-rajeev-resume-cv-ml.pdf",
  },
];

export const resumeTrack = (slug: ResumeTrack["slug"]) =>
  resumeTracks.find((t) => t.slug === slug)!;
