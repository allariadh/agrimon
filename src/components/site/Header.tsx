import { Sprout } from "lucide-react";

const navItems = [
  { label: "الرئيسية", href: "#hero" },
  { label: "الآلات", href: "#catalog" },
  { label: "من نحن", href: "#about" },
  { label: "اتصل بنا", href: "#contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <a href="#hero" className="flex items-center gap-2 font-bold text-primary">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-accent/20 text-primary">
            <Sprout className="h-4 w-4" />
          </span>
          <span className="text-lg">إستشارة</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:brightness-95 hover:shadow-md active:scale-[0.98]"
        >
          طلب استشارة
        </a>
      </div>
    </header>
  );
}
