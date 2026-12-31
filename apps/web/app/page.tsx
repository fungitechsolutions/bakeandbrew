import ClosingCta from "@/components/landing/ClosingCta";
import Gallery from "@/components/landing/Gallery";
import Hero from "@/components/landing/Hero";
import InquiryForm from "@/components/landing/InquiryForm";
import Mentors from "@/components/landing/Mentors";
// Industry Network section hidden for now — restore with the <OurPartners /> line below.
// import OurPartners from "@/components/landing/OurPartners";
import Programs from "@/components/landing/Programs";
import { TestimonialsSection } from "@/components/landing/Testimonials";
import Training from "@/components/landing/Training";
import { JsonLd } from "@/components/seo/json-ld";
import {
  createOrganizationJsonLd,
  createWebsiteJsonLd,
  homeMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = homeMetadata;

export default function Home() {
  return (
    <main id="main-content" className="bg-paper">
      <JsonLd data={[createOrganizationJsonLd(), createWebsiteJsonLd()]} />
      {/* The hero's fixed canvas carries the cup from one section to the
          next; the clip keeps it from showing past them. */}
      <div className="[clip-path:inset(0)]">
        <Hero />
        <Programs />
      </div>
      <Training />
      <Mentors />
      <Gallery />
      <TestimonialsSection />
      {/* <OurPartners /> */}
      <InquiryForm />
      <ClosingCta />
    </main>
  );
}
