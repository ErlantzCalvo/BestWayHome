# BestWayHome 🏠

A simple tool that finds and displays the fastest driving routes between two locations.

The idea behind this project is simple: **avoid traffic on your daily commute from work to home**, without having to open Google Maps and manually check alternative routes every day.

Just run it, compare the available routes, and find the best way home.

## Disclaimer

This project was built without AI: code written by hand, documentation read the old-fashioned way, just like a caveman.

This README was also written by hand, like a medieval minstrel.

## Usage

Clone the repository and install the dependencies:

```bash
git clone https://github.com/ErlantzCalvo/BestWayHome.git
cd BestWayHome
npm install
```

Copy `.env.example` to `.env` and fill in the required configuration values.

```bash
cp .env.example .env
```

The only optional parameter is `ROUTE_ALIASES`.

Run with the following command:

```bash
npm start
```

### Google Maps API Key

You can use a [Google Maps Demo Key](https://developers.google.com/maps/demo-key) to try the project without providing credit card details or setting up billing.

Please note that Demo Keys are intended for prototyping and testing, and are subject to usage limits and API availability.
