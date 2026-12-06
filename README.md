# App landing pages

This Next.js site uses the App Router. Snowtrace is available at `/snowtrace/zh` and `/snowtrace/en`. The root and `/snowtrace` temporarily redirect to Chinese. Snowtrace’s shared layout, components, and locale content live in `app/snowtrace/_site`. Place future products in their own route prefixes.

## Local checks

```sh
npm ci
npm run lint
npm run build
npm run start
```

## Download and site URLs

Set `SNOWTRACE_ANDROID_URL_ZH` and `SNOWTRACE_ANDROID_URL_EN` before building to provide approved public HTTPS download destinations for each locale. An empty or invalid value displays the locale’s unavailable state. The page evaluates these values during the build.

`SNOWTRACE_SITE_URL` optionally sets the origin for canonical and alternate-language URLs. Vercel builds use `VERCEL_URL` by default, when available.

## Snowtrace assets

The timeline is a genuine Chinese-language Android capture from the Snowtrace promotional demo vault. It is resized for the web. The page uses the app’s own Android launcher icon.

- Coffee photograph within the app capture by Nathan Dumlao. [Unsplash photo](https://unsplash.com/photos/cappuccino-coffee-in-mug-tA90pRfL2gM)
- Forest photograph within the app capture by Kristaps Grundsteins. [Unsplash photo](https://unsplash.com/photos/a-path-through-a-forest-with-lots-of-trees-2mq6Oxhx5cg)
- Both photographs use the [Unsplash License](https://unsplash.com/license). The Chiron GoRound TC webfont is a Google Fonts subset for the landing-page copy, distributed under the [SIL Open Font License](public/snowtrace/chiron-goround-OFL.txt).
