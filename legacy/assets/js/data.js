// Content data for the portfolio. Edit here to update the site.
window.PORTFOLIO = {
  roles: [
    "production LLM agents.",
    "computer vision pipelines.",
    "edge AI on Jetson.",
    "RAG & retrieval systems.",
    "large-scale data platforms.",
    "observability dashboards.",
  ],

  // `id` powers the filter pills, `color` (R,G,B) drives the constellation.
  skills: [
    {
      id: "lang",
      icon: "⚡",
      title: "Languages & Frameworks",
      short: "Languages",
      color: "108,92,231",
      tags: ["Python", "Java", "JavaScript", "C"],
    },
    {
      id: "aiml",
      icon: "🧠",
      title: "AI / ML Frameworks",
      short: "AI / ML",
      color: "0,210,255",
      tags: ["PyTorch", "TensorFlow", "Transformers", "MLflow", "LangGraph", "Scikit-learn", "XGBoost", "CatBoost"],
    },
    {
      id: "cv",
      icon: "👁️",
      title: "Computer Vision & Edge AI",
      short: "Computer Vision",
      color: "255,107,157",
      tags: ["YOLO", "RF-DETR", "ByteTrack", "DeepSORT", "BlazePose", "BlazeFace", "SAM v2", "DepthAnything v2", "DeepFace", "trtPose", "Ultralytics", "OpenCV"],
    },
    {
      id: "deploy",
      icon: "🚀",
      title: "Optimization & Deployment",
      short: "Deployment",
      color: "46,230,160",
      tags: ["TensorRT", "ONNX", "Triton", "FP16/FP32 Quant", "CoreML", "Jetson AGX Orin", "GStreamer", "DeepStream"],
    },
    {
      id: "agentic",
      icon: "🤖",
      title: "Agentic AI Systems",
      short: "Agentic AI",
      color: "255,184,77",
      tags: ["LangGraph", "Multi-intent routing", "ReAct sub-agents", "Redis checkpointing", "RAG pipelines", "Tool registries", "Conversational state"],
    },
    {
      id: "data",
      icon: "🗄️",
      title: "Data Engineering",
      short: "Data Eng",
      color: "167,139,250",
      tags: ["Large-scale acquisition", "Dataset audits", "Label Studio", "Roboflow", "LabelImg", "Augmentation", "Dataset versioning"],
    },
    {
      id: "cloud",
      icon: "☁️",
      title: "Cloud & MLOps",
      short: "Cloud / MLOps",
      color: "56,189,248",
      tags: ["AWS (S3, EC2, SageMaker, KVS, Rekognition)", "GCP (Cloud Run, Pub/Sub, BigQuery, Eventarc)", "Azure", "Terraform", "Distroless Docker", "GitHub Actions", "ArgoCD"],
    },
    {
      id: "obs",
      icon: "📊",
      title: "Observability & Analytics",
      short: "Observability",
      color: "244,114,182",
      tags: ["Streamlit", "Plotly", "Structured logging", "BigQuery Storage API (Arrow)", "GCP Log Router", "Pub/Sub analytics"],
    },
    {
      id: "backend",
      icon: "🔌",
      title: "Backend & Integration",
      short: "Backend",
      color: "52,211,153",
      tags: ["FastAPI", "Express.js", "Pydantic v2", "SQLModel", "PySerial", "REST APIs", "HMAC-signed APIs", "Vehicle ECU serial"],
    },
    {
      id: "db",
      icon: "💾",
      title: "Databases & Messaging",
      short: "Databases",
      color: "251,146,60",
      tags: ["PostgreSQL", "BigQuery", "Redis (SSL)", "Amazon S3", "Qdrant", "GCP Pub/Sub"],
    },
  ],

  experience: [
    {
      title: "LLM Agent Analytics & Observability",
      project: "CVS Shopper Assist Platform",
      client: "Client: CVS Health (via TrueFoundry)",
      period: "Jan 2026 – Present",
      summary:
        "A production LLM shopping assistant on CVS retail's product page — FastAPI + LangGraph agent, a Pub/Sub → BigQuery ingestion service, and a Streamlit observability dashboard. Owned the ingestion service and dashboard end-to-end; contributed to the agent workflow.",
      points: [
        "Built a <strong>Streamlit observability dashboard</strong> over pre-computed BigQuery tables — KPIs, per-node latency, conversation drill-down, errors and full request traces in one surface.",
        "<strong>Cut dashboard latency ~5×</strong> via parallelized BigQuery fetchers (ThreadPoolExecutor), the BigQuery Storage Read API (Arrow), and minute-rounded cache keys.",
        "Designed an <strong>Add-to-Cart KPI tracker</strong> matching deterministic completion strings on responses, with breakdowns by fulfillment type.",
        "Built a <strong>Pub/Sub → BigQuery ingestion service on Cloud Run</strong> producing five pre-computed analytics tables, moving parsing/aggregation to ingest time.",
        "Engineered a <strong>two-phase ingestion pipeline</strong> with five layers of deduplication for exactly-once-effective behavior despite redeliveries.",
        "Authored the structured <strong>CVSEVENT logging contract</strong> and drove a zero-downtime schema migration to v2 pre-computed tables.",
        "Provisioned with <strong>Terraform</strong>; shipped on distroless Docker images with GitHub Actions CI and ArgoCD across QA and prod-east.",
      ],
      tags: ["LangGraph", "FastAPI", "BigQuery", "Cloud Run", "Streamlit", "Terraform", "ArgoCD"],
    },
    {
      title: "Pharmacy & Retail Computer Vision POCs",
      project: "CVS Pharmacy & Retail CV",
      client: "Client: CVS Health (via TrueFoundry)",
      period: "Jan 2026",
      summary:
        "Rapid computer-vision proofs-of-concept prototyped and demoed for CVS Health stakeholders ahead of broader pipeline development.",
      points: [
        "Built a <strong>prescription-dispensing verification POC</strong> that scans tablets/capsules and verifies them against the prescribed NDC using per-NDC trained models.",
        "Developed a <strong>retail-aisle inventory robot POC</strong> for autonomous rack scanning — detecting low stock, cross-checking backroom inventory, and creating restock tasks.",
      ],
      tags: ["Computer Vision", "POC", "Object Detection", "Retail AI"],
    },
    {
      title: "Large-Scale Legal Dataset Pipeline",
      project: "Domain-Specific SLM Data Platform",
      client: "Internal — Small Language Model pretraining",
      period: "KeyValue",
      summary:
        "A production-grade pipeline that collected 20M+ legal documents from IndianKanoon and LiiIndia for SLM pretraining.",
      points: [
        "Architected a <strong>4-stage modular system</strong> (main → year → document links → text) with hierarchical JSON preserving metadata and full text.",
        "Implemented multi-process & async concurrency with adaptive rate-limiting, retry logic, user-agent rotation, and automated 403-recovery.",
        "Built incremental S3 ingestion, Slack monitoring, and Dockerized cloud-logging across AWS EC2, GCP, and Azure.",
        "<strong>Outcome:</strong> one of the largest internal structured legal datasets, with far higher reliability/throughput and minimal manual supervision.",
      ],
      tags: ["Async", "AWS", "GCP", "Azure", "S3", "Data Engineering"],
    },
    {
      title: "Vehicle Pose & View Classification",
      project: "End-to-End ML Pipeline",
      client: "KeyValue",
      period: "",
      summary:
        "A full ML pipeline determining vehicle pose via object detection + wheel-keypoint detection to verify alignment before image capture.",
      points: [
        "Transitioned orientation logic from a segmentation heuristic to a <strong>keypoint-driven geometric model</strong>, sharply improving reliability.",
        "Built a deterministic geometric validator enforcing pose checks across <strong>8 viewpoints</strong>, plus an interactive window for ambiguous cases.",
        "Packaged the workflow as an <strong>AWS SageMaker pipeline</strong> — ingestion, preprocessing, training, evaluation, and model registry.",
        "<strong>Outcome:</strong> reduced manual annotation effort by <strong>80–90%</strong> with reliable classification even on edge cases.",
      ],
      tags: ["SageMaker", "Keypoint Detection", "PyTorch", "Geometry"],
    },
    {
      title: "Unattended Luggage Detection",
      project: "Surveillance & Kabam CCTV",
      client: "KeyValue",
      period: "",
      summary:
        "An unattended-luggage detection system for robotic surveillance and real-world CCTV, integrated into the existing video analytics engine.",
      points: [
        "Curated/annotated datasets with OpenImages V7, Label Studio, Roboflow, LabelImg; benchmarked <strong>VLMs</strong> (PaliGemma 2, Florence 2, DETR, Detectron, RT-DETR, MOLMO).",
        "Detection with YOLO + tracking via <strong>ByteTrack / DeepSORT</strong>, with automated alert triggers for unattended objects.",
        "Led dataset engineering for Kabam — <strong>quality audits</strong>, label-space correction, and RF-DETR-compatible dataset prep.",
        "Deployed final models on <strong>NVIDIA Triton</strong> with optimized ONNX/TensorRT formats for real-time inference.",
      ],
      tags: ["YOLO", "RF-DETR", "ByteTrack", "Triton", "VLMs", "TensorRT"],
    },
    {
      title: "Smart Seating Solution for ADAS Cars",
      project: "Edge AI on NVIDIA Jetson AGX Orin",
      client: "KeyValue",
      period: "",
      summary:
        "An end-to-end AI seat-adjustment system deployed on NVIDIA Jetson AGX Orin, integrating with the car ECU.",
      points: [
        "Built real-time multi-model pipelines — person detection, pose, face detection, landmarks, segmentation — with <strong>YOLO, BlazePose, BlazeFace, SAM v2, DepthAnything v2, trtPose, DeepFace</strong>.",
        "Trained regression models (ANN, XGBoost, CatBoost, Random Forest) for ECU-driven seat adjustment; benchmarked & finalized the best performer.",
        "Implemented <strong>NVIDIA GStreamer</strong> pipelines (CPU/GPU) for real-time RTSP streaming and multi-threaded multi-camera handling.",
        "Converted PyTorch models to <strong>TensorRT</strong> engines (FP16/FP32) for low-latency on-device inference; integrated outputs with the ECU over PySerial.",
        "Reflashed Jetson devices; configured CUDA, cuDNN, TensorRT, JetPack; deployed with NVIDIA Runtime Docker.",
      ],
      tags: ["Jetson", "TensorRT", "GStreamer", "BlazePose", "SAM v2", "PySerial"],
    },
  ],

  projects: [
    {
      name: "Monocular Depth Estimation",
      stack: "YOLOv5 + MiDaS",
      desc: "A real-time pipeline estimating per-object distance from a single RGB image/frame — accurate under 10 m across varying scene complexity and resolutions.",
      tags: ["YOLOv5", "MiDaS", "Real-time", "Depth"],
      link: "https://github.com/krishnapriyarajeev/Monocular_Depth_Estimation",
    },
    {
      name: "G-Rizer",
      stack: "Gmail API + OpenAI",
      desc: "A Gmail-integrated tool that retrieves emails from specified senders and uses the OpenAI API to produce concise, organized summaries highlighting key points.",
      tags: ["Gmail API", "OpenAI", "Summarization", "LLM"],
      link: "https://github.com/krishnapriyarajeev/G-Rizer",
    },
  ],

  mentoring: [
    {
      icon: "🎓",
      title: "Fresher training mentor",
      desc: "Mentored junior team members and new joiners; delivered sessions on Sentence Transformers and Vector Databases.",
    },
    {
      icon: "🧩",
      title: "AI upskilling sessions",
      desc: "Ran hands-on sessions on a Data SQL Agent (agent architectures + DB fetching) and Image Generation (model families, architectures, demos).",
    },
    {
      icon: "🔦",
      title: "AI Spotlight talks",
      desc: "Delivered internal talks on the latest image generation & editing models (e.g., Seedream 4.0) to keep the team current with generative AI.",
    },
    {
      icon: "✍️",
      title: "TensorRT blog & workshops",
      desc: "Co-authored a technical blog on TensorRT optimization; ran workshops on Jetson, DeepStream, quantization, and real-time inference.",
    },
    {
      icon: "🛡️",
      title: "KeyBreak2K25 CTF",
      desc: "Participated in the in-house Security Department CTF, contributing to cross-team learning and security awareness.",
    },
  ],

  certs: [
    "Introduction to Machine Learning — IIT Madras (NPTEL)",
    "Mathematics for Machine Learning: Linear Algebra — Imperial College London",
    "Python for Everybody Specialization — University of Michigan",
    "Artificial Intelligence and Machine Learning — Centre for Innovation, IIT Madras",
    "Cybersecurity Training, INMOVIDU — IIT Guwahati",
  ],
};
