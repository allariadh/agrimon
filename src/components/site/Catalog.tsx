import { ChevronLeft, TrendingUp, Sprout, Fuel } from "lucide-react";
import harvester from "@/assets/catalog-harvester.jpg";
import seeder from "@/assets/catalog-seeder.jpg";
import tractor from "@/assets/catalog-tractor.jpg";

type Machine = {
  title: string;
  description: string;
  stat: string;
  icon: typeof TrendingUp;
  image: string;
  featured?: boolean;
};

const machines: Machine[] = [
  {
    title: "جرار حديث",
    description:
      "محرك ذو كفاءة عالية وتصميم مريح للعمل الشاق لساعات طويلة.",
    stat: "يوفر 25% من استهلاك الوقود",
    icon: Fuel,
    image: tractor,
    featured: true,
  },
  {
    title: "آلة البذر الآلية",
    description:
      "دقة متناهية في توزيع البذور لضمان نموٍ متماثلٍ لكامل الحقل.",
    stat: "يقلل فاقد الزراعة بنسبة 50%",
    icon: Sprout,
    image: seeder,
  },
  {
    title: "حاصدة متطورة",
    description:
      "نظام فرز ذكي يقلل من الفاقد أثناء الحصاد، ويزيد من جودة الحبوب.",
    stat: "يزيد من جودة الحصاد ويقلل الفاقد",
    icon: TrendingUp,
    image: harvester,
  },
];

export function Catalog() {
  return (
    <section id="catalog" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="text-right">
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              كتالوج الآلات المختارة
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              أحدث التقنيات المختارة خصيصاً للمناخ الجزائري
            </p>
          </div>
          <a
            href="#catalog"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-accent-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            عرض الكل
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {machines.map((m) => (
            <article
              key={m.title}
              className="group overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={m.image}
                  alt={m.title}
                  width={800}
                  height={512}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {m.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground shadow">
                    الأكثر طلباً
                  </span>
                )}
              </div>
              <div className="p-5 text-right">
                <h3 className="text-lg font-bold text-foreground">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {m.description}
                </p>
                <div className="mt-4 flex items-center justify-end gap-2 rounded-lg bg-secondary px-3 py-2 text-xs font-medium text-primary">
                  <span>{m.stat}</span>
                  <m.icon className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
