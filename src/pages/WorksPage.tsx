import React from "react";
import { pageUrl } from "../links";
import Layout from "../components/Layout";
import PageBanner from "../components/PageBanner";
import { CaseStudySection, BeforeAfterSection } from "../components/CaseStudies";
import CtaBand from "../components/CtaBand";

// The Our works page: two case studies (photo and how the work was done) and a few before and after works. The words and
// photo paths are in src/works.ts.
export default function WorksPage() {
  return (
    <Layout>
      <PageBanner
        title="Our works"
        description="Case studies from our work for property owners in Tamil Nadu, with photos and what was done."
        eyebrow="Jai Hind NRI Properties"
        image="images/banner/works"
        crumbs={[{ label: "Home", href: pageUrl() }, { label: "Our works" }]}
      />

      <CaseStudySection />
      <BeforeAfterSection />

      <CtaBand
        title="Have a project in mind?"
        text="Tell us about your property and what you want done, on WhatsApp or through the contact page."
      />
    </Layout>
  );
}
