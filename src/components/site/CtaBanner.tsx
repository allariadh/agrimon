export function CtaBanner() {
  return (
    <section id="cta" className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-20">
      <div
        aria-hidden
        className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 text-center md:px-8">
        <h2 className="text-2xl font-bold md:text-3xl">
          احصل على استشارة مجانية لاختيار الآلة المناسبة لأرضك
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
          خبراؤنا متواجدون لمساعدتك في تحليل احتياجات مزرعتك وتقديم أفضل الحلول
          التقنية المتاحة.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-md transition-all hover:brightness-95 hover:shadow-lg active:scale-[0.98]"
          >
            تحدث مع خبير الآن
          </a>
          <a
            href="#catalog"
            className="inline-flex items-center justify-center rounded-md border border-primary-foreground/40 px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10"
          >
            تحميل الكتالوج
          </a>
        </div>
      </div>
    </section>
  );
}
