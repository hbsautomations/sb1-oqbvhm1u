import SyntheticHero from "@/components/ui/synthetic-hero";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-screen min-h-screen flex flex-col relative">
      <SyntheticHero
        title="AI-Automated Reels Marketing"
        description="Grow your brand with AI-powered content creation. Stop wasting time on manual posting and let our automated system generate viral-ready reels for Instagram, TikTok, and YouTube Shorts"
        badgeText="AUTOMATE"
        badgeLabel="Growth"
        ctaButtons={[
          { text: "Book Call", href: "https://calendly.com/luxereelspersonal/30min", primary: true },
          { text: "Learn More", href: "/learn-more" }
        ]}
        microDetails={[
          "Viral-Ready Content",
          "24/7 Posting Automation",
          "Multi-Platform Distribution",
        ]}
      />
      <HowItWorks />
      <Footer />
    </div>
  );
}
