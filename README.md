# Wayfinder

A React and TanStack Query prototype for planning multi-city journeys. Add cities, choose a departure date and flexibility window, select transport modes, and compare illustrative routes by cost or comfort.

## Run locally

```sh
npm install
npm run dev
```

## Provider integration status

Results are generated locally from sample adapters named for Rail Europe, Skyscanner, Direct Ferries, and Rentalcars.com. The app does **not** contact these services, check real availability, search actual flexible dates or times, calculate real prices, or book trips. Prices are illustrative per-person figures and traveler count does not affect them. The comfort score is illustrative as well.

To make this production-ready, implement server-side adapters for at least three authorized travel APIs, normalize their offers into legs, combine compatible legs with real dates and connection constraints, and return booking links and transparent total prices. Keep API credentials on the server. Provider access, coverage, terms and available transport modes depend on agreements with each provider.
