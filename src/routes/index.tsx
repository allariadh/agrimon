import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Comparison } from "@/components/site/Comparison";
import { Catalog } from "@/components/site/Catalog";
import { Testimonials } from "@/components/site/Testimonials";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "إستشارة — حلول المكننة الزراعية في شمال الجزائر" },
      {
        name: "description",
        content:
          "إستشارة: منصة تزود مزارعي شمال الجزائر بأحدث الجرارات وآلات البذر والحاصدات لتحسين الإنتاجية وتقليل التكاليف.",
      },
      { property: "og:title", content: "إستشارة — حلول المكننة الزراعية" },
      {
        property: "og:description",
        content: "جهد أقل، تكلفة أقل، حصاد أفضل. اكتشف كتالوج الآلات الزراعية المختارة.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Comparison />
        <Catalog />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
