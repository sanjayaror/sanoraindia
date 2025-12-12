import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import AboutPreview from "@/components/home/AboutPreview";
import TeamPreview from "@/components/home/TeamPreview";
import BlogPreview from "@/components/home/BlogPreview";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Sanora India Pvt. Ltd. | Precision Dentistry & AI Innovation</title>
        <meta 
          name="description" 
          content="Sanora India bridges 32 years of dental excellence with cutting-edge AI-driven fintech and ed-tech solutions. MSME registered, serving clinics across India." 
        />
        <meta name="keywords" content="dental laboratory, dental clinic, TMJ therapy, fintech, ed-tech, AI, New Delhi, India" />
        <link rel="canonical" href="https://sanoraindia.com" />
      </Helmet>
      
      <Layout>
        <HeroSection />
        <ServicesOverview />
        <AboutPreview />
        <TeamPreview />
        <BlogPreview />
        <CTASection />
      </Layout>
    </>
  );
}
