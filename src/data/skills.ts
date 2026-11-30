export type SkillGroup = { title: string; items: string[] };

/** The union of the skills on both resume tracks (src/data/resumes.ts). */
export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Python", "TypeScript", "SQL", "JavaScript", "Java", "C"] },
  {
    title: "LLM & agents",
    items: [
      "LangGraph",
      "Agno",
      "OpenAI Agents SDK",
      "Tool-calling & ReAct agents",
      "RAG",
      "NL-to-SQL",
      "Hybrid retrieval",
      "Structured output (Pydantic, Zod)",
      "LLM evals",
      "MCP",
    ],
  },
  {
    title: "Computer vision",
    items: ["YOLO11 (detect, segment, pose)", "RF-DETR", "ByteTrack", "DeepSORT", "Depth Anything V2", "MediaPipe", "SAM 2.1", "OpenCV"],
  },
  {
    title: "Optimization & deployment",
    items: ["TensorRT", "ONNX", "NVIDIA Triton", "CoreML", "Jetson AGX Orin", "GStreamer"],
  },
  {
    title: "ML frameworks",
    items: ["PyTorch", "scikit-learn", "CatBoost", "XGBoost", "TensorFlow / Keras", "MLflow"],
  },
  {
    title: "Data engineering",
    items: ["BigQuery", "Pub/Sub", "Dataflow (Apache Beam)", "AWS SQS", "sqlglot", "Idempotent ingestion", "Label Studio", "Roboflow"],
  },
  {
    title: "Cloud & MLOps",
    items: [
      "AWS (S3, EC2, SageMaker, Kinesis Video Streams)",
      "GCP (Cloud SQL, Vertex AI)",
      "Docker",
      "Kubernetes & Helm",
      "GitHub Actions",
      "ArgoCD",
    ],
  },
  {
    title: "Backend & data stores",
    items: ["FastAPI", "NestJS", "GraphQL", "PostgreSQL", "pgvector", "Redis", "Qdrant"],
  },
];
