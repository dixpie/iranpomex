# Non-brand SEO architecture

## Page ownership
Each commercial intent has one canonical page. No separate shallow price-only pages.
- /category/waterproofing: خرید عایق رطوبتی، خرید و قیمت محصولات آب‌بندی، مواد آب‌بندی ساختمان
- /category/pool-waterproofing: خرید عایق استخر، قیمت آب‌بند استخر
- /category/roof-waterproofing: خرید عایق پشت‌بام
- /category/balcony-waterproofing: خرید عایق تراس و بالکن
- /category/bathroom-waterproofing: خرید عایق سرویس بهداشتی
- /category/polymer-waterproofing: خرید عایق پلیمری
- /category/two-component-waterproofing: خرید آب‌بند دوجزئی
- /category/tile-adhesive: خرید چسب کاشی، قیمت چسب کاشی، چسب سرامیک؛ hub
- /category/paste-tile-adhesive: خرید و قیمت چسب کاشی خمیری
- /category/powder-tile-adhesive: خرید و قیمت چسب کاشی پودری
- /category/porcelain-tile-adhesive: خرید چسب کاشی پرسلان
- /category/acid-resistant-tile-adhesive: خرید چسب ضد اسید
- Remaining categories include concrete adhesive, concrete admixtures, concrete antifreeze, superplasticizer, microsilica, grout, sealants, primers, repair mortars, coatings and installation tools.
- Guides address informational intent; link directly to the primary commercial category. Product pages target manufacturer/model-specific queries.

Server-rendered crawlable links, descriptive H1/canonical/metadata, BreadcrumbList, Organization and Product markup (real product only), validated Offer in IRR when actual positive TOMAN price and stock known, sitemap excludes demo products, search/filter variants and cart noindex. No fabricated rating, stock, price or review. Demo mode is not indexable. Photos optimized WebP; Next Image for content; local Persian font. Current baseline is not measured; no ranking guarantee.

## Critical conditions before go-live
1. Export every indexed and linked old WordPress URL from sitemap, Search Console, analytics and server access logs. Preserve all valuable page URLs or map one-to-one to relevant new URLs via 301; the exact-path migration inventory and transitional legacy bridge are documented in MIGRATION.md; previous blanket shop/category redirects are removed. Do not blanket-redirect unrelated or removed content to the homepage.
2. Import all actual products, stock, price, technical info and images with supplier approval. Expand category-specific helpful content and compare verified data, link to actual datasheets, identify technical reviewers with approval. Avoid creating weak pages merely for keywords.
3. Validate status, redirect hops, sitemap canonical URLs, product markup in Rich Results Test and robots on staging. Staging must noindex; remove only on production launch.
4. Measure Search Console non-brand click share for known query rows with regex matching Pomex/pomex/پومکس/ایران پومکس/پومکس لوکس and variants. Track hidden query share separately; compare non-brand clicks, organic orders and quote leads monthly. Baseline Google Search Console access was not available at build time.
5. Measure Lighthouse and actual Core Web Vitals with production hosting and real data. Aim LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75; not yet measured. Use caching/pagination, production CDN, security and abuse prevention.
6. Only publish validated catalogue with actual commercial details; no ranking guarantee.
