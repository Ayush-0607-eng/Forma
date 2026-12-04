# Forma Currency Converter

A responsive currency converter with exchange rates, cryptocurrency prices, and commodity prices.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## Features

- Convert between supported currencies, starting with USD to INR
- Search for currencies and swap the selected pair
- View crypto prices and 24-hour changes
- View gold, silver, copper, aluminum, platinum, and palladium prices
- Choose a display currency and commodity price unit
- Responsive layout for desktop and mobile

## Data sources

- [Frankfurter](https://frankfurter.dev/) for currency exchange rates
- [CoinLore](https://www.coinlore.com/cryptocurrency-data-api) for cryptocurrency prices
- [Gold API](https://gold-api.com/docs) for precious metals and copper
- [MetalMarket.cash](https://metalmarket.cash/developers/metal-price-api) for aluminum

The APIs are used without an API key. Exchange rates are reference rates and may update less often than market prices. Market prices are indicative and can differ from a broker or retailer's price.

## Price notes

Market prices are indicative. Crypto prices can move quickly; commodity spot prices and daily FX references may differ from prices offered by a broker or retailer.

When an API cannot provide every requested market price, the app may show: “Some market prices are unavailable. Showing available quotes. Showing the latest available prices.” Available quotes remain visible while unavailable quotes are left blank.
