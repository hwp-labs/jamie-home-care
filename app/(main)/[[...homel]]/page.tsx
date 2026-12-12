import type { Metadata } from "next";
import { Hero } from "@/components/molecules/hero";
import { OurServices } from "@/components/molecules/our-services";
import { CompassionFirst } from "@/components/molecules/compassion-first";
import { HowItWorks } from "@/components/molecules/how-it-works";
import { CallToAction } from "@/components/organisms/call-to-action";
import { PATH } from "@/constants/PATH";

export const metadata: Metadata = {
  alternates: { canonical: PATH.home },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <OurServices />
      <CompassionFirst />
      <HowItWorks />
      <CallToAction />
    </>
  );
}
