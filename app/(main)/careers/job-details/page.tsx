import type { Metadata } from "next";
import { Jumbotron } from "@/components/organisms/jumbotron";
import { PATH } from "@/constants/PATH";
// 
import { DetailsTable } from "@/components/molecules/job-details/details-table";
import { DetailsContent } from "@/components/molecules/job-details/details-content";

export const metadata: Metadata = {
  title: "Job Details",
  alternates: { canonical: PATH.jobDetails },
};

export default function JobDetailsPage() {
  return (
    <>
      <Jumbotron
        current="Job Details"
        title="Personal Support Worker (PSW)"
        description="Join a team that treats care as a calling, not just a shift."
      />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="space-y-12">
            <DetailsTable />
            <DetailsContent />
          </div>
        </div>
      </div>
    </>
  );
}
