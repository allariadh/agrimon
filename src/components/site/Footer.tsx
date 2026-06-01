import { Sprout, Phone, MapPin, Mail, Facebook, Instagram, AtSign } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8">
        {/* Contact */}
        <div className="text-right">
          <h4 className="mb-4 text-base font-bold">تواصل معنا</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/85">
            <li className="flex items-center justify-end gap-2">
              <span>+213 (0) 555 12 34 56</span>
              <Phone className="h-4 w-4 text-accent" />
            </li>
            <li className="flex items-center justify-end gap-2">
              <span>شارع الحصاد، المنطقة الصناعية، الجزائر العاصمة</span>
              <MapPin className="h-4 w-4 text-accent" />
            </li>
            <li className="flex items-center justify-end gap-2">
              <span>contact@istishara.dz</span>
              <Mail className="h-4 w-4 text-accent" />
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <div className="text-right">
          <h4 className="mb-4 text-base font-bold">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/85">
            {[
              "الخصوصية",
              "الشروط والأحكام",
              "الأسئلة الشائعة",
              "مركز المساعدة",
            ].map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-accent">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Brand */}
        <div className="text-right">
          <div className="flex items-center justify-end gap-2">
            <h4 className="text-lg font-bold">إستشارة</h4>
            <span className="grid h-8 w-8 place-items-center rounded-md bg-accent/25">
              <Sprout className="h-4 w-4 text-accent" />
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/85">
            الرائد الجزائري في تقديم الحلول الزراعية والآلات الحديثة لرفع كفاءة
            الإنتاج المحلي.
          </p>
          <div className="mt-5 flex items-center justify-end gap-3">
            {[Facebook, Instagram, AtSign].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="grid h-9 w-9 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-primary-foreground/70 md:px-8">
          © 2024 إستشارة، جميع الحقوق محفوظة لتعزيز الزراعة الجزائرية. صنع بكل
          فخر في الجزائر
        </p>
      </div>
    </footer>
  );
}
