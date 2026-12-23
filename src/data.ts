/** Fake projection tables — portfolio demo only. Not real employer data. */

export type Product = {
  sku: string
  locale: string
  name: string
  colour: string
  shape: string
}

export type Price = {
  sku: string
  country: string
  price: number
  currency: string
}

export type Stock = {
  sku: string
  warehouse: string
  available: number
}

export type StoreProfile = {
  id: string
  label: string
  country: string
  locale: string
  /** Warehouses this market uses for ATP display */
  warehouses: string[]
}

export const products: Product[] = [
  { sku: '100234', locale: 'de-DE', name: 'Brille Modell Nova', colour: 'Schwarz', shape: 'Rectangle' },
  { sku: '100234', locale: 'pl-PL', name: 'Okulary Model Nova', colour: 'Czarny', shape: 'Rectangle' },
  { sku: '100891', locale: 'de-DE', name: 'Aviator Classic', colour: 'Gold', shape: 'Aviator' },
  { sku: '100891', locale: 'pl-PL', name: 'Aviator Klasyczny', colour: 'Złoty', shape: 'Aviator' },
  { sku: '101120', locale: 'de-DE', name: 'Cat Eye Mira', colour: 'Havanna', shape: 'Cat eye' },
  { sku: '101120', locale: 'pl-PL', name: 'Cat Eye Mira', colour: 'Hawana', shape: 'Cat eye' },
  { sku: '102450', locale: 'de-DE', name: 'Round Softline', colour: 'Tortoise', shape: 'Round' },
  { sku: '102450', locale: 'pl-PL', name: 'Round Softline', colour: 'Żółwiowy', shape: 'Round' },
]

export const prices: Price[] = [
  { sku: '100234', country: 'DE', price: 89, currency: 'EUR' },
  { sku: '100234', country: 'AT', price: 92, currency: 'EUR' },
  { sku: '100234', country: 'CH', price: 99, currency: 'CHF' },
  { sku: '100234', country: 'PL', price: 389, currency: 'PLN' },
  { sku: '100891', country: 'DE', price: 129, currency: 'EUR' },
  { sku: '100891', country: 'AT', price: 134, currency: 'EUR' },
  { sku: '100891', country: 'CH', price: 149, currency: 'CHF' },
  { sku: '100891', country: 'PL', price: 549, currency: 'PLN' },
  { sku: '101120', country: 'DE', price: 109, currency: 'EUR' },
  { sku: '101120', country: 'AT', price: 112, currency: 'EUR' },
  { sku: '101120', country: 'CH', price: 119, currency: 'CHF' },
  { sku: '101120', country: 'PL', price: 469, currency: 'PLN' },
  { sku: '102450', country: 'DE', price: 79, currency: 'EUR' },
  { sku: '102450', country: 'AT', price: 82, currency: 'EUR' },
  { sku: '102450', country: 'CH', price: 89, currency: 'CHF' },
  { sku: '102450', country: 'PL', price: 349, currency: 'PLN' },
]

export const stocks: Stock[] = [
  { sku: '100234', warehouse: 'Plattling', available: 340 },
  { sku: '100234', warehouse: 'Billbrook', available: 120 },
  { sku: '100891', warehouse: 'Plattling', available: 0 },
  { sku: '100891', warehouse: 'Billbrook', available: 45 },
  { sku: '101120', warehouse: 'Plattling', available: 88 },
  { sku: '101120', warehouse: 'Billbrook', available: 12 },
  { sku: '102450', warehouse: 'Plattling', available: 210 },
  { sku: '102450', warehouse: 'Billbrook', available: 0 },
]

export const stores: StoreProfile[] = [
  {
    id: 'de-hh',
    label: 'Germany · Hamburg',
    country: 'DE',
    locale: 'de-DE',
    warehouses: ['Plattling', 'Billbrook'],
  },
  {
    id: 'at-wien',
    label: 'Austria · Vienna',
    country: 'AT',
    locale: 'de-DE',
    warehouses: ['Plattling'],
  },
  {
    id: 'ch-zh',
    label: 'Switzerland · Zurich',
    country: 'CH',
    locale: 'de-DE',
    warehouses: ['Billbrook'],
  },
  {
    id: 'pl-wa',
    label: 'Poland · Warsaw',
    country: 'PL',
    locale: 'pl-PL',
    warehouses: ['Plattling', 'Billbrook'],
  },
]

export type CatalogCard = {
  sku: string
  name: string
  colour: string
  shape: string
  priceLabel: string
  stockTotal: number
  stockByWarehouse: { warehouse: string; available: number }[]
  available: boolean
}

export function joinCatalog(store: StoreProfile): CatalogCard[] {
  const bySku = new Map<string, Product>()
  for (const p of products) {
    if (p.locale === store.locale) bySku.set(p.sku, p)
  }

  return [...bySku.values()].map((product) => {
    const price = prices.find((r) => r.sku === product.sku && r.country === store.country)
    const stockByWarehouse = stocks
      .filter((s) => s.sku === product.sku && store.warehouses.includes(s.warehouse))
      .map((s) => ({ warehouse: s.warehouse, available: s.available }))
    const stockTotal = stockByWarehouse.reduce((sum, s) => sum + s.available, 0)
    return {
      sku: product.sku,
      name: product.name,
      colour: product.colour,
      shape: product.shape,
      priceLabel: price
        ? `${price.price.toFixed(2)} ${price.currency}`
        : 'No price',
      stockTotal,
      stockByWarehouse,
      available: stockTotal > 0,
    }
  })
}

export function storageFootprint(sku: string) {
  const p = products.filter((r) => r.sku === sku).length
  const pr = prices.filter((r) => r.sku === sku).length
  const s = stocks.filter((r) => r.sku === sku).length
  return { products: p, prices: pr, stocks: s, total: p + pr + s }
}
