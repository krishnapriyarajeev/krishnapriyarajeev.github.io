/**
 * Education and certifications.
 *
 * Fields marked optional are the ones LinkedIn carries but the site does not
 * have yet — fill them in and they render automatically. Leave one out and
 * its row is simply omitted, so partial data never looks broken.
 */

export type Education = {
  school: string;
  degree: string;
  field?: string;
  start: string;
  end: string;
  grade?: string;
  /** Activities, societies, coursework — anything worth surfacing. */
  notes?: string[];
  /**
   * Pre-university entries render compactly so the degree stays dominant.
   * Set on schooling and coaching, omitted on the degree.
   */
  secondary?: boolean;
};

export const education: Education[] = [
  {
    school: "TKM College of Engineering, Kollam",
    degree: "Bachelor of Technology — B.Tech (Hons.)",
    field: "Computer Science",
    start: "2020",
    end: "2024",
    grade: "8.91 CGPA",
  },
  {
    school: "Resonance Eduventures Limited",
    secondary: true,
    degree: "Engineering entrance coaching",
    start: "Apr 2019",
    end: "Apr 2020",
  },
  {
    school: "St Antony's Public School",
    secondary: true,
    degree: "Higher Secondary",
    start: "Jun 2017",
    end: "Mar 2019",
    grade: "95%",
  },
  {
    school: "International Indian School Al-Jubail",
    secondary: true,
    degree: "Schooling",
    start: "Apr 2005",
    end: "Apr 2017",
    grade: "10 CGPA",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  /** e.g. "Mar 2023" — omit if unknown. */
  issued?: string;
  /** Omit when the credential does not expire. */
  expires?: string;
  credentialId?: string;
  url?: string;
  /** Groups the list into sections. */
  category: "AI / ML" | "Mathematics" | "Programming" | "Security";
};

export const certifications: Certification[] = [
  {
    name: "Introduction to Machine Learning",
    issuer: "IIT Madras (NPTEL)",
    category: "AI / ML",
  },
  {
    name: "Artificial Intelligence and Machine Learning",
    issuer: "Centre for Innovation, IIT Madras",
    category: "AI / ML",
  },
  {
    name: "Mathematics for Machine Learning: Linear Algebra",
    issuer: "Imperial College London",
    category: "Mathematics",
  },
  {
    name: "Python for Everybody Specialization",
    issuer: "University of Michigan",
    category: "Programming",
  },
  {
    name: "Cybersecurity Training",
    issuer: "INMOVIDU — IIT Guwahati",
    category: "Security",
  },
];

export const CERT_CATEGORIES = ["AI / ML", "Mathematics", "Programming", "Security"] as const;

/**
 * Technical writing, workshops and talks. Sits with education because it is
 * the same kind of evidence: what I've studied, and what I've taught back.
 */
export type Talk = { title: string; detail: string };

export const writingAndTalks: Talk[] = [
  {
    title: "TensorRT optimization — technical blog",
    detail:
      "Co-authored a published technical blog on TensorRT optimization, covering conversion and quantization tradeoffs for real-time inference.",
  },
  {
    title: "Jetson, DeepStream & quantization workshops",
    detail:
      "Ran hands-on internal workshops on edge deployment, DeepStream pipelines, quantization and real-time inference.",
  },
  {
    title: "Sentence Transformers & Vector Databases",
    detail:
      "Delivered training sessions to new joiners on embedding models and vector search as part of fresher onboarding.",
  },
  {
    title: "Data SQL Agent & Image Generation sessions",
    detail:
      "Hands-on upskilling sessions on agent architectures with database retrieval, and on image generation model families and architectures.",
  },
  {
    title: "AI Spotlight talks",
    detail:
      "Internal talks on current image generation and editing models, keeping the team current with generative AI.",
  },
];
