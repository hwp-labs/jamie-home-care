import type { Metadata } from "next";
import { APP } from "@/constants/APP";
import { PATH } from "@/constants/PATH";
import { CallToAction } from "@/components/organisms/call-to-action";
import { Jumbotron } from "@/components/organisms/jumbotron";
import { momentUtils } from "@/utils/moment-utils";
// 
import { Container, Content, TableOfContents } from "@/components/molecules/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: PATH.privacyPolicy },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Jumbotron
        current="Privacy Policy"
        title="Privacy Policy"
        description={`Last updated: ${momentUtils.longDate(APP.startDate)}`}
      />
      <div className="bg-white">
        <Container>
          <TableOfContents />
          <Content />
        </Container>
        <CallToAction />
      </div>
    </>
  );
}
