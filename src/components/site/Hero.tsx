import heroImg from "@/assets/hero-tractor.jpg";

export function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="relative h-[460px] w-full overflow-hidden md:h-[560px]">
        <img
          src={heroImg}
          alt="جرار حديث في حقول شمال الجزائر"
          width={1920}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-black/20 to-black/40" />

        <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 md:px-8">
          <div className="w-full max-w-xl rounded-2xl bg-background/25 p-6 backdrop-blur-md ring-1 ring-white/30 md:p-8">
            <h1 className="text-3xl font-extrabold leading-tight text-white drop-shadow md:text-5xl">
              جهد أقل، تكلفة أقل، حصاد أفضل
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-white/90 md:text-base">
              نحن نوفر لك أحدث الآلات الزراعية لتطوير مزرعتك في شمال الجزائر
              وتقليل الأعباء اليومية.
            </p>
            <a
              href="#catalog"
              className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl active:scale-[0.98]"
            >
              تصفح الآلات
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
