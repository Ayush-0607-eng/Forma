import { useEffect, useMemo, useState } from 'react'
import { ArrowDownUp, ArrowUpRight, Check, ChevronDown, Clock3, Globe2, LoaderCircle, Search, Sparkles, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react'

const API = 'https://api.frankfurter.dev/v2'
const currencyMeta = {
  USD: ['United States dollar', '🇺🇸'], EUR: ['Euro', '🇪🇺'], GBP: ['British pound', '🇬🇧'], JPY: ['Japanese yen', '🇯🇵'],
  INR: ['Indian rupee', '🇮🇳'], CAD: ['Canadian dollar', '🇨🇦'], AUD: ['Australian dollar', '🇦🇺'], CHF: ['Swiss franc', '🇨🇭'],
  CNY: ['Chinese yuan', '🇨🇳'], SGD: ['Singapore dollar', '🇸🇬'], NZD: ['New Zealand dollar', '🇳🇿'], HKD: ['Hong Kong dollar', '🇭🇰'],
  KRW: ['South Korean won', '🇰🇷'], MXN: ['Mexican peso', '🇲🇽'], BRL: ['Brazilian real', '🇧🇷'], ZAR: ['South African rand', '🇿🇦'],
  THB: ['Thai baht', '🇹🇭'], AED: ['UAE dirham', '🇦🇪'], SEK: ['Swedish krona', '🇸🇪'], NOK: ['Norwegian krone', '🇳🇴'],
}
const formatter = (code, value) => new Intl.NumberFormat(undefined, { style: 'currency', currency: code, maximumFractionDigits: value < 1 ? 5 : 2 }).format(value)
const getCurrencySymbol = (code) => {
  try { return new Intl.NumberFormat('en', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }).formatToParts(0).find((part) => part.type === 'currency')?.value || '' } catch { return '' }
}
const flagByCurrency = { USD: '🇺🇸', EUR: '🇪🇺', GBP: '🇬🇧', JPY: '🇯🇵', INR: '🇮🇳', CAD: '🇨🇦', AUD: '🇦🇺', CHF: '🇨🇭', CNY: '🇨🇳', SGD: '🇸🇬', NZD: '🇳🇿', HKD: '🇭🇰', KRW: '🇰🇷', MXN: '🇲🇽', BRL: '🇧🇷', ZAR: '🇿🇦', THB: '🇹🇭', AED: '🇦🇪', SEK: '🇸🇪', NOK: '🇳🇴' }
const cryptoAssets = [
  { id: 'btc-bitcoin', symbol: 'BTC', name: 'Bitcoin', mark: '₿', tone: 'bitcoin' },
  { id: 'eth-ethereum', symbol: 'ETH', name: 'Ethereum', mark: '◆', tone: 'ethereum' },
  { id: 'sol-solana', symbol: 'SOL', name: 'Solana', mark: '◎', tone: 'solana' },
  { id: 'usdt-tether', symbol: 'USDT', name: 'Tether', mark: '₮', tone: 'tether' },
  { id: 'bnb-binance-coin', symbol: 'BNB', name: 'BNB', mark: '◇', tone: 'bnb' },
  { id: 'xrp-xrp', symbol: 'XRP', name: 'XRP', mark: '✕', tone: 'xrp' },
  { id: 'doge-dogecoin', symbol: 'DOGE', name: 'Dogecoin', mark: 'Ð', tone: 'doge' },
  { id: 'ada-cardano', symbol: 'ADA', name: 'Cardano', mark: '●', tone: 'ada' },
]
const metalAssets = [
  { id: 'gold', priceSymbol: 'XAU', name: 'Gold', symbol: 'Au', kind: 'precious', defaultUnit: 'g', sourceUnit: 'oz' },
  { id: 'silver', priceSymbol: 'XAG', name: 'Silver', symbol: 'Ag', kind: 'precious', defaultUnit: 'g', sourceUnit: 'oz' },
  { id: 'copper', priceSymbol: 'HG', name: 'Copper', symbol: 'Cu', kind: 'industrial', defaultUnit: 'kg', sourceUnit: 'lb' },
  { id: 'aluminum', name: 'Aluminum', symbol: 'Al', kind: 'industrial', defaultUnit: 'kg', sourceUnit: 't' },
  { id: 'platinum', priceSymbol: 'XPT', name: 'Platinum', symbol: 'Pt', kind: 'precious', defaultUnit: 'g', sourceUnit: 'oz' },
  { id: 'palladium', priceSymbol: 'XPD', name: 'Palladium', symbol: 'Pd', kind: 'precious', defaultUnit: 'g', sourceUnit: 'oz' },
]
const metalUnits = { precious: [{ id: 'g', label: 'gram' }, { id: 'oz', label: 'troy oz' }, { id: 'kg', label: 'kg' }], industrial: [{ id: 'kg', label: 'kg' }, { id: 'lb', label: 'lb' }, { id: 't', label: 'tonne' }] }
const unitFactors = {
  precious: { oz: { g: 1 / 31.1034768, oz: 1, kg: 1000 / 31.1034768 } },
  industrial: { t: { kg: 0.001, lb: 1 / 2204.6226218, t: 1 }, lb: { kg: 2.2046226218, lb: 1, t: 2204.6226218 } },
}

function CurrencySelect({ value, currencies, onChange, label }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const selected = currencies.find((item) => item.code === value)
  const filtered = currencies.filter((item) => `${item.code} ${item.name} ${currencyMeta[item.code]?.[0] || ''}`.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    const close = (event) => { if (!event.target.closest(`[data-select="${label}"]`)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [label])

  return <div className="relative" data-select={label}>
    <button type="button" aria-label={`Select ${label} currency`} onClick={() => { setOpen(!open); setQuery('') }} className="currency-select group">
      <span className="currency-symbol">{getCurrencySymbol(value) || <span className="flag">{flagByCurrency[value] || '🌐'}</span>}</span>
      <span className="min-w-0 text-left"><span className="block text-[15px] font-semibold tracking-wide">{value}</span><span className="block truncate text-[11px] text-white/40">{currencyMeta[value]?.[0] || selected?.name || value}</span></span>
      <ChevronDown size={15} className={`ml-auto shrink-0 text-white/40 transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
    {open && <div className="currency-menu">
      <div className="menu-search"><Search size={14} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search currency" /></div>
      <div className="max-h-60 overflow-y-auto">
        {filtered.map((item) => <button type="button" key={item.code} onClick={() => { onChange(item.code); setOpen(false) }} className="menu-item">
          <span className="currency-symbol menu-currency-symbol">{getCurrencySymbol(item.code) || <span className="flag">{flagByCurrency[item.code] || '🌐'}</span>}</span><span className="min-w-0 flex-1 text-left"><span className="block text-sm font-medium">{item.code}</span><span className="block truncate text-[11px] text-white/40">{currencyMeta[item.code]?.[0] || item.name}</span></span>{value === item.code && <Check size={15} className="text-lime-300" />}
        </button>)}
        {!filtered.length && <p className="px-4 py-5 text-center text-xs text-white/40">No currencies found</p>}
      </div>
    </div>}
  </div>
}

function App() {
  const [currencies, setCurrencies] = useState([])
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [amount, setAmount] = useState('100')
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [marketCurrency, setMarketCurrency] = useState('INR')
  const [marketFx, setMarketFx] = useState(null)
  const [marketFxDate, setMarketFxDate] = useState(null)
  const [cryptoQuotes, setCryptoQuotes] = useState({})
  const [metalQuotes, setMetalQuotes] = useState({})
  const [marketLoading, setMarketLoading] = useState(true)
  const [marketError, setMarketError] = useState('')
  const [metalChoices, setMetalChoices] = useState(Object.fromEntries(metalAssets.map((metal) => [metal.id, metal.defaultUnit])))
  const [marketRefresh, setMarketRefresh] = useState(0)

  useEffect(() => {
    fetch(`${API}/currencies`).then((response) => { if (!response.ok) throw new Error('Could not load currencies'); return response.json() })
      .then((data) => setCurrencies(data.filter((item) => item.type === 'currency').map((item) => ({ code: item.iso_code, name: item.name })).filter((item) => item.code)))
      .catch(() => setCurrencies(Object.keys(currencyMeta).map((code) => ({ code, name: currencyMeta[code][0] }))))
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    if (from === to) {
      setQuote({ rate: 1, date: null })
      setLoading(false)
      return () => { active = false }
    }
    fetch(`${API}/rate/${from}/${to}`)
      .then((response) => { if (!response.ok) throw new Error('A rate for this currency pair is not available right now.'); return response.json() })
      .then((data) => { if (active) setQuote({ rate: data.rate, date: data.date }) })
      .catch((err) => { if (active) { setError(err.message || 'Unable to fetch the latest rate. Please try again.'); setQuote(null) } })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [from, to, refreshKey])

  const converted = useMemo(() => quote && Number.isFinite(Number(amount)) ? Number(amount || 0) * quote.rate : null, [amount, quote])
  const rateDate = quote?.date ? new Date(`${quote.date}T12:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : null

  useEffect(() => {
    let active = true
    const loadMarket = async () => {
      setMarketLoading(true)
      setMarketError('')
      const nextCrypto = {}
      try {
        const response = await fetch('https://api.coinlore.net/api/tickers/?start=0&limit=100')
        if (!response.ok) throw new Error('Crypto quote unavailable')
        const data = await response.json()
        const supported = new Set(cryptoAssets.map((asset) => asset.symbol))
        data.data.filter((coin) => supported.has(coin.symbol.toUpperCase())).forEach((coin) => { nextCrypto[coin.symbol.toUpperCase()] = coin })
      } catch {}
      if (!active) return
      setCryptoQuotes(nextCrypto)
      const metalResults = await Promise.allSettled(metalAssets.map(async (metal) => {
        if (metal.priceSymbol) {
          const response = await fetch(`https://api.gold-api.com/price/${metal.priceSymbol}`)
          if (!response.ok) throw new Error('Metal quote unavailable')
          const data = await response.json()
          return [metal.id, { ...data, price: Number(data.price), unit: metal.sourceUnit === 'oz' ? 'USD / troy oz' : 'USD / lb' }]
        }
        const response = await fetch('https://metalmarket.cash/api/v1/prices/aluminum')
        if (!response.ok) throw new Error('Aluminum quote unavailable')
        const data = await response.json()
        const quote = data.aluminum || data
        return [metal.id, { ...quote, price: Number(quote.price), unit: quote.unit || 'USD / tonne' }]
      }))
      if (active) {
        const nextMetals = {}
        metalResults.forEach((result) => { if (result.status === 'fulfilled') nextMetals[result.value[0]] = result.value[1] })
        setMetalQuotes(nextMetals)
      }
      if (active) {
        if (!Object.keys(nextCrypto).length && !metalResults.some((result) => result.status === 'fulfilled')) setMarketError('Market prices could not be reached. Please try again shortly.')
        else if (metalResults.some((result) => result.status === 'rejected')) setMarketError('Some market prices are unavailable. Showing available quotes.')
        setMarketLoading(false)
      }
    }
    loadMarket().catch(() => { if (active) { setMarketError('Market prices could not be reached. Please try again shortly.'); setMarketLoading(false) } })
    const interval = window.setInterval(loadMarket, 60000)
    return () => { active = false; window.clearInterval(interval) }
  }, [marketRefresh])

  useEffect(() => {
    if (marketCurrency === 'USD') { setMarketFx(1); setMarketFxDate(null); return }
    let active = true
    fetch(`${API}/rate/USD/${marketCurrency}`)
      .then((response) => { if (!response.ok) throw new Error('Currency rate unavailable'); return response.json() })
      .then((data) => { if (active) { setMarketFx(data.rate); setMarketFxDate(data.date) } })
      .catch(() => { if (active) { setMarketFx(null); setMarketFxDate(null) } })
    return () => { active = false }
  }, [marketCurrency])

  const swap = () => { setFrom(to); setTo(from) }

  return <div className="app-shell min-h-screen overflow-hidden text-white">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
      <a href="#top" className="brand flex items-center gap-3"><span className="brand-mark"><span /></span><span className="text-[15px] font-semibold tracking-[0.2em]">FORMA</span></a>
      <div className="flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-[11px] tracking-wide text-white/55"><span className="live-dot" /> LIVE MARKETS <span className="hidden text-white/25 sm:inline">·</span><span className="hidden sm:inline">REFERENCE RATES</span></div>
    </header>

    <main id="top" className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-5 pb-16 pt-10 sm:px-10 sm:pt-16">
      <div className="eyebrow mb-6 flex items-center gap-2"><span className="h-px w-7 bg-lime-300/70" /> CURRENCY, CONSIDERED <span className="h-px w-7 bg-lime-300/70" /></div>
      <h1 className="hero-title text-center">A world of currencies.<br /><em>One clear view.</em></h1>
      <p className="mt-5 max-w-md text-center text-sm leading-6 text-white/45 sm:text-[15px]">Thoughtful exchange rates for wherever life takes you.</p>

      <section className="converter-card mt-10 w-full max-w-[620px] sm:mt-12">
        <div className="card-topline"><span>CONVERTER</span><span className="flex items-center gap-1.5"><Sparkles size={12} className="text-lime-300/80" /> SIMPLE. CLEAR. CURRENT.</span></div>
        <div className="p-5 sm:p-8">
          <div className="mb-2 flex items-center justify-between px-1"><label htmlFor="amount" className="field-label">YOU SEND</label><span className="text-[10px] tracking-[0.12em] text-white/30">AMOUNT</span></div>
          <div className="amount-row">
            <input id="amount" inputMode="decimal" autoComplete="off" value={amount} onChange={(event) => setAmount(event.target.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'))} aria-label="Amount to convert" />
            <CurrencySelect label="source" value={from} currencies={currencies} onChange={setFrom} />
          </div>

          <div className="swap-divider"><span /><button type="button" onClick={swap} aria-label="Swap currencies" className="swap-button"><ArrowDownUp size={16} /></button><span /></div>

          <div className="mb-2 flex items-center justify-between px-1"><span className="field-label">YOU RECEIVE</span><span className="text-[10px] tracking-[0.12em] text-white/30">ESTIMATED</span></div>
          <div className="result-row" aria-live="polite">
            <div className="result-value">{loading ? <LoaderCircle className="animate-spin text-white/35" size={25} /> : error ? <span className="text-sm text-rose-200/80">Rate unavailable</span> : converted === null ? '—' : formatter(to, converted)}</div>
            <CurrencySelect label="target" value={to} currencies={currencies} onChange={setTo} />
          </div>
          {error && <p role="alert" className="mt-3 text-xs leading-5 text-rose-200/75">{error}</p>}
          <div className="rate-strip mt-5">
            <div className="flex min-w-0 items-center gap-2"><span className="rate-icon"><ArrowUpRight size={14} /></span><span className="truncate text-xs text-white/55">{quote ? <>1 {from} <span className="mx-1 text-white/25">=</span> <strong className="font-medium text-white/85">{new Intl.NumberFormat(undefined, { maximumSignificantDigits: 7 }).format(quote.rate)} {to}</strong></> : 'Fetching exchange rate'}</span></div>
            <button type="button" onClick={() => setRefreshKey((value) => value + 1)} className="refresh-label" aria-label="Refresh rate"><span className={`refresh-dot ${loading ? 'pulse' : ''}`} />{loading ? 'UPDATING' : 'REFRESH'}</button>
          </div>
        </div>
        <div className="card-footer"><span className="flex items-center gap-2"><Clock3 size={13} /> {rateDate ? `Rate dated ${rateDate}` : 'Rates update through the day'}</span><span className="flex items-center gap-1.5"><Globe2 size={13} /> FRANKFURTER</span></div>
      </section>

      <div className="below-note mt-6 flex max-w-[620px] items-start gap-3 px-2"><span className="note-star">✳</span><p>Rates are sourced from central banks and updated throughout the day. Your bank or card provider may apply a different rate.</p></div>

      <section className="markets-section mt-20 w-full max-w-[1000px]" id="markets">
        <div className="markets-heading">
          <div><div className="eyebrow mb-4 flex items-center gap-2"><span className="h-px w-7 bg-lime-300/70" /> THE MARKETS, AT A GLANCE</div><h2 className="markets-title">A closer look at <em>value.</em></h2><p className="mt-3 text-sm text-white/40">Popular digital assets and essential materials, in your currency.</p></div>
          <div className="market-controls"><label htmlFor="market-currency">DISPLAY CURRENCY</label><select id="market-currency" value={marketCurrency} onChange={(event) => setMarketCurrency(event.target.value)}>{currencies.map((item) => <option key={item.code} value={item.code}>{item.code} · {item.name}</option>)}</select><button type="button" className="market-refresh" onClick={() => setMarketRefresh((value) => value + 1)} aria-label="Refresh market prices"><RefreshCw size={14} className={marketLoading ? 'animate-spin' : ''} /></button></div>
        </div>
        <div className="market-meta"><span><i className="live-dot" /> LIVE ASSET QUOTES</span><span>CRYPTO REFRESHES EVERY MINUTE</span></div>
        {marketError && <div role="status" className="market-error">{marketError} {Object.keys(cryptoQuotes).length > 0 && 'Showing the latest available prices.'}</div>}
        <div className="market-grid">
          <article className="market-panel">
            <div className="panel-heading"><div><span className="panel-kicker">01 / DIGITAL ASSETS</span><h3>Crypto</h3></div><span className="panel-count">{Object.keys(cryptoQuotes).length || (marketLoading ? '···' : '0')} ASSETS</span></div>
            <div className="asset-list">{cryptoAssets.map((asset) => {
              const quote = cryptoQuotes[asset.symbol]
              const usd = Number(quote?.price_usd)
              const change = Number(quote?.percent_change_24h)
              return <div className="asset-row" key={asset.id}><span className={`asset-mark ${asset.tone}`}>{asset.mark}</span><span className="asset-name"><strong>{asset.name}</strong><small>{asset.symbol}</small></span><span className="asset-price">{usd ? <><strong>{formatter('USD', usd)}</strong><small className={change >= 0 ? 'positive' : 'negative'}>{Number.isFinite(change) && <>{change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}{Math.abs(change).toFixed(2)}% <span>24h</span></>}</small></> : <span className="price-placeholder">{marketLoading ? 'Loading…' : 'Unavailable'}</span>}</span><span className="secondary-price">{usd && marketFx ? formatter(marketCurrency, usd * marketFx) : '—'}</span></div>
            })}</div>
            <div className="panel-footnote">Prices from CoinLore · 24-hour change shown</div>
          </article>
          <article className="market-panel">
            <div className="panel-heading"><div><span className="panel-kicker">02 / MATERIALS</span><h3>Commodities</h3></div><span className="panel-count">USD / UNIT</span></div>
            <div className="asset-list">{metalAssets.map((metal) => {
              const quote = metalQuotes[metal.id]
              const amount = quote?.price
              const selectedUnit = metalChoices[metal.id]
              const unitAmount = Number.isFinite(amount) ? amount * unitFactors[metal.kind][metal.sourceUnit][selectedUnit] : null
              return <div className="asset-row metal-row" key={metal.id}><span className={`metal-mark ${metal.kind}`}>{metal.symbol}</span><span className="asset-name"><strong>{metal.name}</strong><small>{quote?.unit || (metal.kind === 'precious' ? 'USD / troy oz' : 'USD / tonne')}</small></span><span className="asset-price metal-price">{unitAmount !== null ? <><strong>{formatter('USD', unitAmount)}</strong><small>per {metalUnits[metal.kind].find((unit) => unit.id === selectedUnit)?.label}</small></> : <span className="price-placeholder">{marketLoading ? 'Loading…' : 'Unavailable'}</span>}</span><select className="unit-select" aria-label={`${metal.name} price unit`} value={selectedUnit} onChange={(event) => setMetalChoices((current) => ({ ...current, [metal.id]: event.target.value }))}>{metalUnits[metal.kind].map((unit) => <option key={unit.id} value={unit.id}>{unit.label}</option>)}</select><span className="secondary-price metal-secondary">{unitAmount !== null && marketFx ? formatter(marketCurrency, unitAmount * marketFx) : '—'}</span></div>
            })}</div>
            <div className="panel-footnote">Precious metals and copper: Gold API · aluminum: MetalMarket.cash · refreshes every minute</div>
          </article>
        </div>
        <div className="market-disclaimer"><span>ⓘ</span><p>Market prices are indicative. Crypto prices can move quickly; commodity spot prices and daily FX references may differ from prices offered by a broker or retailer.</p><span className="fx-date">{marketFxDate ? `FX dated ${marketFxDate}` : marketCurrency === 'USD' ? 'USD reference' : 'FX loading'}</span></div>
      </section>

      <section className="bottom-section mt-16 grid w-full max-w-[900px] grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-5">
        <div className="feature"><span className="feature-number">01</span><div><h2>Made for clarity</h2><p>No noise, no clutter. Just the conversion you need.</p></div></div>
        <div className="feature"><span className="feature-number">02</span><div><h2>Rooted in real data</h2><p>Reference rates aggregated from trusted sources.</p></div></div>
        <div className="feature"><span className="feature-number">03</span><div><h2>Ready for anywhere</h2><p>Explore currencies from across the globe.</p></div></div>
      </section>
    </main>
    <footer className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 pb-6 pt-2 text-[10px] tracking-[0.12em] text-white/25 sm:px-10"><span>FORMA © 2025</span><span>MADE FOR THE MOVING WORLD</span></footer>
  </div>
}

export default App
