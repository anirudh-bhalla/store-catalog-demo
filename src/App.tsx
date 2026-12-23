import { useMemo, useState } from 'react'
import {
  joinCatalog,
  storageFootprint,
  stores,
  type CatalogCard,
  type StoreProfile,
} from './data'
import './App.css'

type Mode = 'browse' | 'restock' | 'tryon'

export default function App() {
  const [store, setStore] = useState<StoreProfile>(stores[0])
  const [mode, setMode] = useState<Mode>('browse')
  const [selected, setSelected] = useState<CatalogCard | null>(null)
  const [cart, setCart] = useState<string[]>([])

  const cards = useMemo(() => joinCatalog(store), [store])
  const demoSku = '100234'
  const footprint = storageFootprint(demoSku)

  function addToCart(sku: string) {
    if (mode === 'tryon' && cart.length >= 3) return
    if (mode === 'tryon' && cart.includes(sku)) return
    setCart((c) => [...c, sku])
  }

  return (
    <div className="shell">
      <header className="top">
        <div className="brand-block">
          <p className="brand">Aperture Desk</p>
          <p className="tagline">Portfolio demo · multi-market store catalog</p>
        </div>
        <p className="disclaimer">
          Fictional brand and fake data. Not affiliated with any employer product.
        </p>
      </header>

      <section className="hero">
        <h1>One SKU. Three tables. Store-shaped join.</h1>
        <p>
          Switch store context to see how locale, country price, and warehouse stock
          combine at read time — without storing the full catalog four times.
        </p>
      </section>

      <section className="controls">
        <label>
          <span>Store context</span>
          <select
            value={store.id}
            onChange={(e) => {
              const next = stores.find((s) => s.id === e.target.value)
              if (next) {
                setStore(next)
                setSelected(null)
              }
            }}
          >
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <div className="token">
          <span>Token</span>
          <code>
            country={store.country} · locale={store.locale} · warehouses=
            {store.warehouses.join('+')}
          </code>
        </div>
        <div className="modes" role="tablist" aria-label="Use case">
          {(
            [
              ['browse', 'Browse'],
              ['restock', 'Restock'],
              ['tryon', 'Try-on (max 3)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={mode === id ? 'active' : ''}
              onClick={() => {
                setMode(id)
                setCart([])
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="model" aria-label="Storage model">
        <h2>What is stored for SKU {demoSku}</h2>
        <p>
          {footprint.products} product + {footprint.prices} price + {footprint.stocks}{' '}
          stock = <strong>{footprint.total} rows</strong> — not countries × everything.
        </p>
        <div className="model-grid">
          <article>
            <h3>Product · SKU + locale</h3>
            <ul>
              <li>de-DE · Brille Modell Nova</li>
              <li>pl-PL · Okulary Model Nova</li>
            </ul>
          </article>
          <article>
            <h3>Price · SKU + country</h3>
            <ul>
              <li>DE 89 EUR · AT 92 EUR</li>
              <li>CH 99 CHF · PL 389 PLN</li>
            </ul>
          </article>
          <article>
            <h3>Stock · SKU + warehouse</h3>
            <ul>
              <li>Plattling 340</li>
              <li>Billbrook 120</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="catalog">
        <div className="catalog-head">
          <h2>Catalog for this store</h2>
          {mode !== 'browse' && (
            <p className="cart-pill">
              Cart {cart.length}
              {mode === 'tryon' ? '/3' : ''} · {cart.join(', ') || 'empty'}
            </p>
          )}
        </div>
        <div className="grid">
          {cards.map((card) => (
            <button
              key={card.sku}
              type="button"
              className={`card ${selected?.sku === card.sku ? 'selected' : ''}`}
              onClick={() => setSelected(card)}
            >
              <div className="swatch" data-shape={card.shape} />
              <h3>{card.name}</h3>
              <p className="meta">
                {card.colour} · {card.sku}
              </p>
              <p className="price">{card.priceLabel}</p>
              <p className={card.available ? 'ok' : 'out'}>
                {card.available ? `${card.stockTotal} in selected warehouses` : 'Unavailable'}
              </p>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <aside className="detail" aria-live="polite">
          <h2>{selected.name}</h2>
          <p>
            Joined for <strong>{store.label}</strong> on SKU {selected.sku}
          </p>
          <dl>
            <div>
              <dt>Name (locale {store.locale})</dt>
              <dd>{selected.name}</dd>
            </div>
            <div>
              <dt>Price (country {store.country})</dt>
              <dd>{selected.priceLabel}</dd>
            </div>
            <div>
              <dt>Stock (store warehouses)</dt>
              <dd>
                {selected.stockByWarehouse.map((s) => (
                  <span key={s.warehouse} className="chip">
                    {s.warehouse}: {s.available}
                  </span>
                ))}
                {selected.stockByWarehouse.length === 0 && '—'}
              </dd>
            </div>
          </dl>
          {mode !== 'browse' && (
            <button
              type="button"
              className="cta"
              disabled={
                !selected.available ||
                (mode === 'tryon' && (cart.length >= 3 || cart.includes(selected.sku)))
              }
              onClick={() => addToCart(selected.sku)}
            >
              {mode === 'restock' ? 'Add to restock cart' : 'Add to try-on cart'}
            </button>
          )}
        </aside>
      )}

      <footer className="foot">
        <p>
          Built as an original portfolio sketch of event-projection + store join ideas.
          Switch Austria vs Germany: same German name, different price and warehouse set.
        </p>
      </footer>
    </div>
  )
}
