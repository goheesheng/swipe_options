import { Header, Footer } from "@/components/layout";
import {
  Hero,
  HowItWorks,
  FeatureComparison,
  CTASection,
} from "@/components/landing";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <FeatureComparison />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
