# Sudhan Polymers - Industrial Brochure Website

A modern, premium industrial brochure website for Sudhan Polymers built with Next.js 14, TypeScript, Tailwind CSS, and React Query.

## 🎯 Overview

This is a production-ready corporate brochure website showcasing industrial products for Sudhan Polymers/Polymers. The site emphasizes premium design, smooth animations, and comprehensive product catalogue browsing.

**Note**: This is NOT an e-commerce site. There is no cart, checkout, or payment functionality. The site is designed for:
- Product showcase
- Company branding
- Product catalogue browsing
- Lead generation via contact forms

## 🚀 Features

### Pages

1. **Landing Page** (`/`)
   - Hero carousel with smooth transitions
   - Company overview section
   - Product categories preview
   - Why Choose Us section with key features
   - Trusted partnerships/brands showcase
   - Contact CTA section
   - Responsive footer

2. **Categories Page** (`/categories`)
   - Dynamic category grid layout
   - Category cards with images
   - Click to browse products in category
   - Loading skeletons for better UX

3. **Products Listing** (`/category/[categoryId]`)
   - Dynamic products grid
   - Search functionality
   - Filter sidebar (extensible)
   - Pagination support
   - Loading states and error handling

4. **Product Details** (`/product/[productId]`)
   - Multiple product image gallery
   - Product specifications table
   - Features list
   - Applications/use cases
   - Breadcrumb navigation
   - Related products section
   - Enquiry form modal
   - WhatsApp CTA button

5. **Contact Page** (`/contact`)
   - Contact form with validation
   - Company information display
   - Google Maps embed
   - Business hours
   - Social media links

## 📋 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 3+
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Icons**: Lucide React

## 🛠️ Installation

### Prerequisites

- Node.js 18+ (20.9+ recommended)
- npm or yarn
- Backend API running on `http://localhost:5000/api`

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

## 📁 Project Structure

```
components/          # Reusable React components
hooks/              # Custom React Query hooks
services/           # API service layer (Axios)
types/              # TypeScript type definitions
utils/              # Utility functions
app/                # Next.js App Router pages
public/             # Static assets
```

## 🔌 API Integration

The app connects to backend APIs. Configure the base URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Required Endpoints

- `GET /categories` - List all categories
- `GET /categories/:id` - Get category details
- `GET /categories/:id/products` - Get products in category
- `GET /products/:id` - Get product details
- `GET /products/:id/related` - Get related products
- `POST /contact` - Submit contact form
- `POST /products/:id/enquiry` - Submit product enquiry

## 🚀 Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run linting
```

## 🎨 Design System

**Color Palette:**
- Primary: Orange (#EA580C)
- Secondary: Dark Charcoal (#1E293B)
- Accent: Industrial Gray (#64748B)

**Typography:**
- Modern sans-serif (Geist)
- Responsive text scaling

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- WCAG AA color contrast
- Screen reader support

## 📚 Key Features

- ✅ Server-side rendering for SEO
- ✅ Dynamic data fetching with React Query
- ✅ Form validation with Zod
- ✅ Smooth animations with Framer Motion
- ✅ Loading skeletons
- ✅ Error boundaries
- ✅ Mobile-first responsive design
- ✅ Image optimization
- ✅ Performance optimized

## 🐛 Troubleshooting

**Dev server won't start:**
```bash
rm -rf .next node_modules
npm install
npm run dev
```

**API calls failing:**
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for errors

## 📖 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind CSS Docs](https://tailwindcss.com)

## 📄 License

Part of Sudhan Polymers web presence.

---

Built with ❤️ using Next.js 14 + TypeScript + React Query + Tailwind CSS
