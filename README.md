# Luminell Shopify Theme

A premium Shopify Online Store 2.0 theme designed for organic beauty brands, featuring exact design replication with custom animations and a complete shopping experience.

## Pages Included

- **Home Page** - Hero, Featured Collections, Bestsellers, Philosophy, Ingredient Spotlight
- **Shop/Products Page** - Collection listing with filters and sorting
- **Product Detail Page** - Full product information with image gallery and tabs
- **Cart Page** - Shopping cart with order summary

## Design System

### Colors
- Primary: #0B2F26 (Deep Green-Black)
- Secondary: #D1BFA3 (Soft Sand Beige)
- Background: #FDFCFB (Off-white)
- Text: #0B2F26

### Typography
- Headings: Cormorant Garamond (serif)
- Body: Inter (sans-serif)

### Features
- Exact color replication
- Custom animations (fade-up, fade-in, slide-in)
- Responsive design (mobile-first)
- Shopify Cart API integration
- Section-based architecture (Online Store 2.0)

## Installation

1. Upload the theme to your Shopify store via Shopify CLI or Admin
2. Activate the theme in Online Store → Themes
3. Customize sections via Theme Editor

## Development

```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Login and push theme
shopify theme login --store your-store.myshopify.com
shopify theme push
```

## Structure

```
.
├── assets/
│   ├── base.css
│   ├── theme.css
│   └── theme.js
├── config/
│   └── settings_schema.json
├── layouts/
│   └── theme.liquid
├── locales/
│   └── en.default.json
├── sections/
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero.liquid
│   ├── featured-collections.liquid
│   ├── bestsellers.liquid
│   ├── philosophy.liquid
│   └── ingredient-spotlight.liquid
├── snippets/
│   ├── product-card.liquid
│   ├── button.liquid
│   ├── badge.liquid
│   └── section-heading.liquid
└── templates/
    ├── index.json
    ├── collection.liquid
    ├── product.liquid
    └── cart.liquid
```

## License

Copyright (c) 2024 Luminell. All rights reserved.

