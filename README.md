# LibCart

A responsive general-marketplace storefront prototype built with plain HTML, CSS, and JavaScript. No build step or external image/font service is required.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What's included

- Twelve marketplace categories and a 34-item sample catalog
- Product search, category browsing, best seller/new/handmade/price filters, sorting, and progressive loading
- Product detail dialog with maker, location, shipping, reviews, and add-to-bag actions
- Shopping bag with quantity controls, subtotal, free-shipping progress, and local storage persistence
- Favorites saved in local storage, responsive layouts, real product photography, and local SVG fallbacks

## Prototype limitations

Catalog, maker, price, shipping, and review data are sample content. Product photography is served from Unsplash and needs an internet connection; original local illustrations are used as fallbacks when photos cannot load. The storefront does not process orders or payments. A production marketplace still needs a backend for buyer and seller accounts, validated catalog and inventory, order management, and a payment provider integration.
