import type { Metadata } from "next";
import { ResumeView } from "@/components/resume/ResumeView";
import { profile } from "@/data/profile";
import { resumeTrack } from "@/data/resumes";

const track = resumeTrack("cv-ml");

export const metadata: Metadata = {
  title: "Resume · Computer Vision & ML",
  description: `Resume of ${profile.name}: ${track.headline}. ${track.summary}`,
};

export default function ResumeCvMlPage() {
  return <ResumeView track={track} />;
}
