import type { Metadata } from "next";
import { Jumbotron } from "@/components/organisms/jumbotron";
import { WhyJoinUs } from "@/components/molecules/why-join-us";
import { Vacancies } from "@/components/molecules/vacancies";
import { HiringProcess } from "@/components/molecules/hiring-process";
import { PATH } from "@/constants/PATH";

export const metadata: Metadata = {
  title: "Careers",
  alternates: { canonical: PATH.careers },
};

export default function CareersPage() {
  return (
    <>
      <Jumbotron
        current="Careers"
        title="Careers"
        description="Join a team that treats care as a calling, not just a shift."
      />
      <WhyJoinUs />
      <Vacancies />
      <HiringProcess />
    </>
  );
}
