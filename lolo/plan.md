# Istishara (إستشارة) — Landing Page Build Plan

A single-page, RTL Arabic landing site for an AgriTech platform, pixel-matching the provided screen.png.

## Scope
- One route: `/` (home). All sections live on this page with smooth-scroll anchors for the header nav (الرئيسية، الآلات، من نحن، اتصل بنا).
- RTL layout site-wide (`<html lang="ar" dir="rtl">`).
- Static content only — no backend, no auth. CTAs are interactive but link to placeholder anchors.

## Design System (src/styles.css)
- Colors (HSL/oklch tokens):
  - `--background`: white
  - `--primary` (deep agricultural green, footer + headings accent): ~#0F3D2E
  - `--accent` (bright light green, CTAs/icons/highlights): ~#4ADE80 / #34D399 range
  - `--muted`: light gray surfaces for card backgrounds
  - `--destructive-soft`: red/orange tint used in the "traditional methods" stat line
- Typography: Google Font **Cairo** (with Tajawal fallback), loaded via `<link>` in `__root.tsx` head; set as default body font in styles.css.
- Card style: rounded-2xl, subtle border, hover lift (`hover:-translate-y-1 hover:shadow-lg transition`).
- Buttons: green-filled primary CTA + dark outline variant for secondary, matching screenshot.

## Page Structure (src/routes/index.tsx + components)
1. **Header** (`components/site/Header.tsx`) — logo "إستشارة" with leaf icon, nav links, green "طلب استشارة" CTA. Sticky, white bg.
2. **Hero** (`Hero.tsx`) — full-width tractor background image, right-aligned translucent text card with headline "جهد أقل، تكلفة أقل، حصاد أفضل", subcopy, and dark green "تصفح الآلات" CTA.
3. **Why Mechanize** (`Comparison.tsx`) — section title "لماذا التحول نحو المكننة؟" with eyebrow "مستقبل الزراعة"; two cards (التقليدية vs الحديثة) with a small circular arrow divider between them; each card has icon, title, description, and a colored stat footer (red for traditional, green for modern).
4. **Catalog** (`Catalog.tsx`) — header "كتالوج الآلات المختارة" + "عرض الكل" link; 3-card grid (حاصدة متطورة، آلة البذر الآلية، جرار حديث) each with image, "الأكثر طلباً" badge on featured, title, description, green stat chip.
5. **Testimonials** (`Testimonials.tsx`) — header "مزارعون يُثقون بنا"; 3 cards with 5-star row, quote, avatar circle + name + region.
6. **CTA Banner** (`CtaBanner.tsx`) — deep green band with headline "احصل على استشارة مجانية...", subcopy, white outlined "تحميل الكتالوج" button + green filled "تحدث مع خبير الآن" button.
7. **Footer** (`Footer.tsx`) — deep green; 3 columns RTL (Brand blurb + social icons, روابط سريعة, تواصل معنا with phone/address/email); bottom copyright line.

## Assets
- Generate 4 images via imagegen (saved to `src/assets/`):
  - `hero-tractor.jpg` — green field with tractor (hero background)
  - `catalog-harvester.jpg` — red combine harvester in wheat
  - `catalog-seeder.jpg` — green seeder machine in field
  - `catalog-tractor.jpg` — green John Deere-style tractor
- Use `lucide-react` icons (Leaf, Tractor, Sprout, Star, Phone, MapPin, Mail, Facebook, Instagram, ArrowLeft, etc.).

## Interactions
- Header nav: smooth scroll to section IDs.
- All buttons: hover state (brightness/scale), focus ring.
- Cards (comparison, catalog, testimonials): hover lift + shadow.
- "عرض الكل" and social icons: hover color shift to accent green.

## Technical Notes
- Set `dir="rtl"` and `lang="ar"` on `<html>` in `__root.tsx` shell.
- Add Cairo font `<link>` in root `head()`.
- Update `index.tsx` head() with Arabic title/description: "إستشارة — حلول المكننة الزراعية في شمال الجزائر".
- All colors via semantic tokens — no hardcoded color classes in components.
- Remove the placeholder content from `src/routes/index.tsx`.

## Files to Create / Edit
- Edit: `src/styles.css` (tokens + font), `src/routes/__root.tsx` (dir/lang/font link), `src/routes/index.tsx` (compose sections + SEO).
- Create: `src/components/site/{Header,Hero,Comparison,Catalog,Testimonials,CtaBanner,Footer}.tsx`.
- Generate: 4 image assets under `src/assets/`.