import { Tractor, Users, TrendingUp, AlertCircle, ArrowLeft } from "lucide-react";

export function Comparison() {
  return (
    <section id="about" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="text-center">
          <span className="text-sm font-medium text-accent-foreground/70">
            مستقبل الزراعة
          </span>
          <h2 className="mt-2 text-2xl font-bold text-foreground md:text-3xl">
            لماذا التحول نحو المكننة؟
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          {/* Modern (visually on the right in RTL, comes first in DOM) */}
          <article className="group rounded-2xl border border-border bg-secondary/40 p-6 transition-all hover:-translate-y-1 hover:shadow-lg md:p-8">
            <div className="flex items-center justify-end gap-3">
              <h3 className="text-lg font-bold text-foreground">المكننة الحديثة</h3>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/25 text-primary">
                <Tractor className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              نحن نوفر حلولاً تكنولوجية متطورة لتحسين دقة عالية في البذر، استهلاك
              وقود منخفض، وحصاداً سريعاً يحافظ على جودة المحصول ويقلل الفواقد المادية.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4 text-sm font-medium text-primary">
              <span>تحسين كفاءة العمل بنسبة 70%</span>
              <TrendingUp className="h-4 w-4" />
            </div>
          </article>

          {/* Arrow divider */}
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent/25 text-primary md:my-0">
            <ArrowLeft className="h-5 w-5" />
          </div>

          {/* Traditional */}
          <article className="group rounded-2xl border border-border bg-secondary/40 p-6 transition-all hover:-translate-y-1 hover:shadow-lg md:p-8">
            <div className="flex items-center justify-end gap-3">
              <h3 className="text-lg font-bold text-foreground">الطرق التقليدية</h3>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-destructive/15 text-destructive">
                <Users className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              الاعتماد على الجهد البدني الشاق يؤدي إلى استنزاف الموارد، بطء في
              الإنجاز، وزيادة في تكاليف اليد العاملة الموسمية مع احتياجٍ ملحوظ في وقت الحصاد.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4 text-sm font-medium text-destructive">
              <span>خسارة تصل إلى 30% من الوقت والمحصول</span>
              <AlertCircle className="h-4 w-4" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
