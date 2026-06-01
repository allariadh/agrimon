import { Star, User } from "lucide-react";

const items = [
  {
    quote:
      "منذ بدأت استخدام الجرار الحديث، لاحظت فرقاً هائلاً في توفير الوقت وسرعة الإنجاز. الفائدة فعلاً تعود مباشرةً على إنتاجية المهنية.",
    name: "فهمي رابح",
    region: "تيزي وزو",
  },
  {
    quote:
      "آلة البذر الآلية دقيقة جداً، نمو المحصول هذا الموسم متجانس بشكل لم أره من قبل، شكراً لفريق إستشارة على الدعم.",
    name: "السيد سليم",
    region: "معسكر",
  },
  {
    quote:
      "الحاصدة المتطورة قلّلت الفاقد بنسبة كبيرة جداً، الاستشارة في شراء الآلات هي أفضل قرار اتخذته لمزرعتي.",
    name: "الحاج أحمد",
    region: "سطيف",
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            مزارعون يُثقون بنا
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            قصص نجاح من مزارعنا الجزائرية
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <article
              key={t.name}
              className="rounded-2xl border border-border bg-secondary/40 p-6 text-right transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex justify-end gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center justify-end gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.region}</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/25 text-primary">
                  <User className="h-5 w-5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
