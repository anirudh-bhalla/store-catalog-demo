# Aperture Desk — portfolio catalog demo

**Original fictional demo** for interviews. Fake optical store desk UI that shows:

- Product rows keyed by **SKU + locale**
- Price rows keyed by **SKU + country**
- Stock rows keyed by **SKU + warehouse**
- Store “token” context driving the join at read time
- Simple **Restock** vs **Try-on (max 3)** cart modes

Not affiliated with any employer. No proprietary code, designs, or data.

## Run locally

```bash
npm install
npm run dev
```

## What to click in a demo

1. Switch **Austria · Vienna** vs **Germany · Hamburg** — same German product name, different price, different warehouse set.
2. Open Poland — Polish locale name + PLN price.
3. Toggle Try-on and add up to three SKUs.

## Related write-up

Case study: https://github.com/anirudh-bhalla/case-study-in-store-product-catalog
