import type { Metadata } from "next";
import { ResumeView } from "@/components/resume/ResumeView";
import { profile } from "@/data/profile";
import { resumeTrack } from "@/data/resumes";

const track = resumeTrack("agentic-backend");

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}: ${track.headline}. ${track.summary}`,
};

export default function ResumePage() {
  return <ResumeView track={track} />;
}
