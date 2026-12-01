export type SkillGroup = { title: string; items: string[] };

/**
 * The union of the skills on both resume tracks (src/data/resumes.ts),
 * plus the voice and real-time stack from the PitchMe personal project.
 */
export const skills: SkillGroup[] = [
  { title: "Languages", items: ["Python", "TypeScript", "SQL"] },
  {
    title: "LLM & agents",
    items: [
      "LangGraph",
      "Agno",
      "OpenAI Agents SDK",
      "MCP",
      "Tool-calling agents",
      "NL-to-SQL",
      "Structured output (Pydantic, Zod)",
      "Guardrails",
      "Human-in-the-loop approval",
      "PII masking",
      "LLM evals",
    ],
  },
  { title: "RAG & retrieval", items: ["Hybrid retrieval", "Embeddings", "pgvector", "Qdrant"] },
  { title: "Voice & real time", items: ["LiveKit Agents", "Deepgram", "Groq", "Praat", "Redis + RQ"] },
  {
    title: "Computer vision & edge AI",
    items: [
      "Ultralytics YOLO (detect, segment, pose)",
      "RF-DETR",
      "ByteTrack / DeepSORT",
      "Depth Anything V2",
      "MediaPipe",
      "OpenCV",
      "TensorRT / ONNX",
      "CoreML",
      "Triton Inference Server",
      "NVIDIA Jetson (GStreamer)",
    ],
  },
  {
    title: "ML & MLOps",
    items: [
      "PyTorch",
      "scikit-learn",
      "pandas",
      "NumPy",
      "CatBoost",
      "XGBoost",
      "TensorFlow / Keras",
      "MLflow",
      "AWS SageMaker",
      "Label Studio",
    ],
  },
  {
    title: "Cloud & data engineering",
    items: [
      "GCP (BigQuery, Dataflow / Apache Beam, Pub/Sub, Cloud SQL, Vertex AI)",
      "AWS (S3, EC2, SQS, SageMaker, Kinesis Video Streams)",
      "Docker",
      "Git",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    title: "Backend",
    items: ["FastAPI", "NestJS", "GraphQL", "PostgreSQL", "Redis", "sqlglot", "pytest"],
  },
];
