# LibMarket

A responsive general-marketplace storefront prototype built with plain HTML, CSS, and JavaScript. No build step or external image/font service is required.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What's included

- Fifteen marketplace categories and a 42-item sample catalog, including separate Clothing, Shoes, and Accessories collections
- Shareable category landing pages with a category-specific photo, description, product count, and curated listings
- Product search, category browsing, a price filter, price sorting, and progressive loading
- Product detail dialog with sample listing details and add-to-bag actions
- Shopping bag with quantity controls, sample subtotal, and local storage persistence
- Favorites saved in local storage, responsive layouts, locally bundled real product photography, and local SVG fallbacks
- Home, Shop, About, Contact, Blog, and More pages with shared navigation

## Prototype limitations

The catalog, shop names, prices, locations, and descriptions are sample content; they are not verified sellers, products, prices, or inventory. Product cards and details label examples as sample listings. Product photographs are downloaded from Unsplash and bundled in `assets/photos`, so they load without external image requests; the Unsplash License is available at https://unsplash.com/license. Original local illustrations remain as image fallbacks.

The bag and favorites are saved only in the current browser's local storage. Checkout and seller registration are unavailable, and the storefront does not accept or process orders or payments. A production marketplace still needs a backend for buyer and seller accounts, validated catalog and inventory, order management, and payment provider integration.

The Shop link opens the catalog view on this static site. About, Contact, Blog, and More are informational preview pages; contact submissions and seller registration are not connected.
