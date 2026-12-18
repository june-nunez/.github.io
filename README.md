# June Nuñez — portfolio and personal projects

Open index.html and choose Projects. Select a photo to open the platform tabs. Use Open full demo for a standalone view. Game and recipe previews use provider-hosted images. Live product results use BuyWhere image URLs. Generated illustrations fill gaps when images are missing or unavailable. The iOS and Android options are interactive browser layouts, not native builds. The Web layout adapts to narrow windows. Search filters the current list. Save items in the current browser. MenuLens totals one of each selected item and clears on reload or when replacing samples with live results.

## Live data

From this unzipped folder, use Node.js 22 or newer and run:

    node server.cjs

Open http://127.0.0.1:4173/#projects and choose a project. Use Get live data or Search API. The server listens on this computer only. Static hosting such as GitHub Pages shows the bundled previews. Live requests need the server. For public deployment use a backend with request limits and protected secrets. Never commit keys to GitHub.

- PlayIndex loads browser games from [FreeToGame](https://www.freetogame.com/api-doc). The preview contains a small snapshot.
- RouteCheck uses [Travel Risk API](https://travelriskapi.com/docs) country scores. Set TRAVEL_RISK_API_KEY on the server before startup. The preview uses fictional places. Saved entries reflect their retrieval date. Consult official travel advisories.
- PriceScout searches Singapore listings from [BuyWhere](https://buywhere.ai/docs/api-reference/search). Set BUYWHERE_API_KEY on the server. Enter a product and choose Search API. Preview prices and merchants are fictional.
- MenuLens uses [HealthyFastFood](https://healthyfastfood.org/five-guys) for the US menu. The static samples are fictional. Review [licensing](https://healthyfastfood.org/data-license) before commercial use.
- Weekplate searches English recipes from [Racion](https://racion.app/en/developers) using the DE market. Enter an ingredient and choose Search API. Preview recipes are a small snapshot.

Optional keys can be provided via environment variables or an external file kept outside this folder with one NAME=value per line. Start with node --env-file=/path/to/private.env server.cjs. Only the two keyed projects need credentials.
