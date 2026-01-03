# Luminell Shopify Theme

A premium Shopify Online Store 2.0 theme converted from Next.js + Tailwind CSS, designed for organic beauty brands.

## Theme Structure

```
.
├── assets/              # CSS, JavaScript, and image files
│   ├── base.css        # Base Shopify styles
│   ├── tailwind.css    # Tailwind CSS utilities
│   ├── global.js       # Global JavaScript functionality
│   ├── product-form.js # Product form handling
│   └── testimonials.js # Testimonials carousel
├── config/             # Theme configuration
│   ├── settings_schema.json  # Theme customization settings
│   └── config.yml      # Shopify CLI configuration
├── layouts/            # Theme layouts
│   └── theme.liquid    # Main theme layout
├── locales/            # Translation files (optional)
├── sections/           # Reusable theme sections
│   ├── header.liquid
│   ├── footer.liquid
│   ├── hero.liquid
│   ├── featured-collections.liquid
│   ├── bestsellers.liquid
│   ├── philosophy.liquid
│   ├── testimonials.liquid
│   ├── main-product.liquid
│   └── main-collection.liquid
├── snippets/           # Reusable UI components
│   ├── product-card.liquid
│   ├── button.liquid
│   ├── badge.liquid
│   ├── section-heading.liquid
│   ├── pagination.liquid
│   └── icon-*.liquid   # Icon SVG snippets
└── templates/          # Page templates
    ├── index.json      # Homepage
    ├── product.json    # Product page
    └── collection.json # Collection page
```

## Key Features

- **Shopify Online Store 2.0**: Full compatibility with Shopify's latest theme architecture
- **Tailwind CSS**: Preserved Tailwind utility classes and custom design system
- **Responsive Design**: Mobile-first design that works on all devices
- **Section-Based Architecture**: Customizable sections for the homepage
- **Product & Collection Pages**: Fully functional product and collection templates
- **Custom Sections**: Hero, Featured Collections, Bestsellers, Philosophy, Testimonials

## Design System

### Colors
- Primary: `#0B2F26` (Deep Green-Black)
- Secondary: `#D1BFA3` (Soft Sand Beige)
- Background: `#FDFCFB` (Off-white)
- Text: `#0B2F26`

### Typography
- Headings: Cormorant Garamond (serif)
- Body: Inter (sans-serif)

## Installation

1. Upload the theme to your Shopify store:
   - Use Shopify CLI: `shopify theme push`
   - Or zip the theme folder and upload via Admin → Online Store → Themes → Add theme

2. Customize the theme:
   - Go to Online Store → Themes → Customize
   - Configure settings via the theme editor

## Development

### Using Shopify CLI

```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Login to your store
shopify theme login --store your-store.myshopify.com

# Start development server
shopify theme dev

# Push theme to store
shopify theme push
```

### Local Development Setup

1. Install dependencies (if using Tailwind build process):
```bash
npm install
```

2. Build Tailwind CSS (if using a build process):
```bash
npx tailwindcss -i ./assets/tailwind.css -o ./assets/tailwind-built.css --watch
```

Note: The theme currently includes pre-compiled Tailwind CSS. For production, you may want to set up a build process to compile Tailwind with your custom configuration.

## Sections

### Homepage Sections

- **Hero**: Full-screen hero section with background image and CTA buttons
- **Featured Collections**: Grid of featured collections with hover effects
- **Bestsellers**: Product grid showcasing bestseller products
- **Philosophy**: Grid of philosophy/values cards
- **Testimonials**: Carousel of customer testimonials

### Product Page

- Product image gallery
- Product information and pricing
- Variant selection
- Add to cart functionality
- Product description tabs

### Collection Page

- Product grid layout
- Filtering and sorting (when enabled)
- Pagination

## Customization

All theme settings can be customized via the Shopify theme editor:

1. **Colors**: Configure color scheme in Theme Settings
2. **Typography**: Adjust fonts and font sizes
3. **Layout**: Modify page width and spacing
4. **Sections**: Add, remove, and reorder sections on any page
5. **Header/Footer**: Customize navigation menus and footer content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- This theme was converted from a Next.js application
- All React components have been converted to Liquid templates
- Tailwind CSS classes are preserved where possible
- Some JavaScript functionality has been adapted for Shopify's architecture
- Cart functionality uses Shopify's native cart API

## License

Copyright (c) 2024 Luminell. All rights reserved.
