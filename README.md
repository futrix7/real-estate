# LuxeHomes - Real Estate Website

A clean, professional real estate website built with Next.js 16, featuring simple design and essential functionality.

## Features

✅ **Clean Design**
- Simple, professional UI
- Static blue color scheme (#0066CC)
- No excessive animations
- Responsive on all devices

✅ **Property Listings**
- Gated community properties
- Open plots
- High-quality images
- "For Sale" status badges
- Property details (beds, baths, sqft)

✅ **Property Categories**
- Houses
- Apartments
- Villas
- Gated Communities
- Open Plots
- Commercial

✅ **Core Sections**
- Hero with search
- Property types browser
- Featured properties
- Features/benefits
- Contact form
- Footer

## Tech Stack

- **Framework:** Next.js 16.2.4
- **React:** 19.2.4
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **TypeScript:** Full type safety

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── PropertyTypes.tsx
│   ├── FeaturedProperties.tsx
│   ├── Features.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
└── public/
```

## Customization

### Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #0066CC;  /* Main blue color */
}
```

### Property Data
Update `components/FeaturedProperties.tsx` to add your properties

### Images
Replace Unsplash URLs with your own property images

## License

MIT License
