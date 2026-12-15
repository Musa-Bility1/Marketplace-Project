# LibCart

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
- Product search, category browsing, best seller/new/handmade/price filters, sorting, and progressive loading
- Product detail dialog with maker, location, shipping, reviews, and add-to-bag actions
- Shopping bag with quantity controls, subtotal, free-shipping progress, and local storage persistence
- Favorites saved in local storage, responsive layouts, locally bundled real product photography, and local SVG fallbacks

## Prototype limitations

Catalog, maker, price, shipping, and review data are sample content. Product photographs are downloaded from Unsplash and bundled in `assets/photos`, so they load without external image requests; the Unsplash License is available at https://unsplash.com/license. Original local illustrations remain as image fallbacks. The storefront does not process orders or payments. A production marketplace still needs a backend for buyer and seller accounts, validated catalog and inventory, order management, and a payment provider integration.
