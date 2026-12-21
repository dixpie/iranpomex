# Iran Pomex — ایران پومکس
فروشگاه چندبرندی و مرجع محصولات شیمیایی ساختمان. Next.js App Router, React, MongoDB, RTL Persian UI.

## Local development
Requires Node.js 20.9+, npm, optionally MongoDB.
```bash
npm ci
cp .env.example .env.local
# for a visual preview, set DEMO_MODE=true
npm run dev
# default local port: 4173
npm test
npm run build
```

Set `DEMO_MODE=false`, `SITE_URL=https://iranpomex.ir`, and the private `MONGODB_URI` in the deployment environment. Run `npm run seed` to initialize indexes and category catalog. Demo products are not written to the database. Keep secrets out of Git.

MongoDB collections:
- products: slug (unique), name, brand, sku, categories (array of category slugs), price (integer TOMAN or null), stock (integer), image (absolute HTTPS or local path), weight, description, published, updatedAt.
- categories: taxonomy references.
- orders: validated pending requests with server-calculated prices. No payment captured or inventory reserved.
- quotes: pending wholesale requests.

No real payment is claimed or implemented. TorobPay, SnappPay and Digipay are displayed as pending options, subject to commercial agreement and technical activation. Production inventory/prices/images and technical datasheets need supplier review. Real online capture, shipping rates, inventory reservations, admin authentication, rate limiting, backup and privacy policies must be completed before commercial go-live.

## Search and migration
See docs/SEO.md and docs/MIGRATION.md. Do not cut over until the 128-path inventory and all additional discovered URLs have been verified against the legacy origin. The new site does not replace the live WordPress installation. Complete URL inventory, full content/product migration, redirects validation and staging signoff before DNS cutover.

Use the catalog import script with a supplier-reviewed JSON file (all fields as described above; include `published:true` only after review). Run `node --env-file-if-exists=.env.local scripts/import-catalog.mjs /path/to/verified-catalog.json`. No real products are invented or pre-seeded.
