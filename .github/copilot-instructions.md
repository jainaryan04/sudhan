# Sudhan Polymers Frontend - Copilot Guidelines

## Project Overview

Sudhan Polymers is a modern, production-ready industrial brochure website built with:
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **HTTP**: Axios

This is NOT an e-commerce site - no cart, checkout, or payments. Focus: Product showcase, company branding, catalogue browsing, and lead generation.

## Project Structure

```
app/                    # Next.js pages (landing, categories, products, contact)
components/             # Reusable UI & feature components
services/              # API service layer (Axios)
hooks/                 # Custom React Query hooks
types/                 # TypeScript type definitions
utils/                 # Utility functions
```

## Key Conventions

### Component Guidelines

1. **Use 'use client' for interactive components**
   - Navbar, Footer, Forms, Galleries
   - Keep server components when possible

2. **Component Types**
   - UI Components: Button, Card, Skeleton (styled components)
   - Feature Components: ImageGallery, EnquiryForm, HeroCarousel
   - Page Components: app/*/page.tsx files

3. **Naming**
   - Components: PascalCase
   - Files: PascalCase.tsx (components), camelCase.ts (utils/services)
   - Props interfaces: ComponentPropsinterface ending

### Styling Approach

- **Tailwind CSS** for all styling
- Use `cn()` utility from `utils/index.ts` for className merging
- Color palette: Orange (#f97316), Charcoal (#1e293b), Gray (#64748b)
- Always include hover/focus/disabled states
- Mobile-first responsive design

### Data Fetching

- **React Query hooks** in `hooks/index.ts` for all data fetching
- Use `apiService` layer from `services/api.ts`
- Always handle loading, error, and success states
- Implement optimistic updates when appropriate

### Forms

- Use **React Hook Form** + **Zod** for validation
- Schema validation in component or separate file
- Show validation errors below inputs
- Loading states on submit buttons

### Error Handling

- Use `ErrorBoundary` component for React errors
- Return `ErrorMessage` component for API errors
- Implement retry buttons for failed requests
- Show loading skeletons during data fetching

### Type Safety

- Always type props and API responses
- Use types from `types/index.ts`
- Create new types for new features
- Avoid `any` type - use `unknown` or generics

## API Integration

### Endpoints (all under `NEXT_PUBLIC_API_URL`)

```
GET  /categories                    # All categories
GET  /categories/:id                # Single category
GET  /categories/:id/products       # Products in category
GET  /products/:id                  # Product details
GET  /products/:id/related          # Related products
POST /contact                       # Contact form submission
POST /products/:id/enquiry          # Product enquiry
```

### Service Pattern

```typescript
// In services/api.ts
async getCategories(): Promise<Category[]> { ... }

// In hooks/index.ts
export const useCategories = () => useQuery({
  queryKey: ['categories'],
  queryFn: () => apiService.getCategories(),
});

// In components
const { data, isLoading, error } = useCategories();
```

## Common Tasks

### Adding a New Page

1. Create `app/[route]/page.tsx`
2. If needs data: Use React Query hooks
3. Import components from `components/`
4. Add 'use client' if interactive
5. Include Breadcrumb navigation
6. Handle loading/error states

### Adding a New Component

1. Create `components/ComponentName.tsx`
2. Export from `components/index.ts`
3. Add TypeScript interfaces for props
4. Use Tailwind for styling
5. Import icons from lucide-react
6. Use `cn()` for className merging

### Adding API Call

1. Add method to `services/api.ts`
2. Create hook in `hooks/index.ts`
3. Use in component with error/loading handling
4. Test with API running

### Adding Form

1. Define Zod schema
2. Create React Hook Form with schema
3. Use EnquiryForm pattern for modals
4. Use mutation hook from React Query
5. Show success/error messages

## Performance Best Practices

- Use `loading skeletons` for data fetching
- Implement `pagination` for large lists
- Cache API responses with React Query
- Use `lazy loading` for routes
- Optimize images
- Minimize bundle size

## Styling Best Practices

- Use consistent spacing (Tailwind scale)
- Maintain color palette consistency
- Implement hover/focus states
- Add smooth transitions
- Test responsive design (mobile, tablet, desktop)
- Use semantic HTML

## Testing & Validation

- Check TypeScript: `npx tsc --noEmit`
- Run linter: `npm run lint`
- Test responsiveness at 320px, 768px, 1024px widths
- Verify loading states with slow networks
- Test error states with broken API
- Check accessibility with keyboard navigation

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Make changes** to components/pages
3. **Test** in browser at `http://localhost:3000`
4. **Check console** for errors
5. **Run linter**: `npm run lint`
6. **Build**: `npm run build` (before deploying)

## Common Patterns

### Error State
```tsx
if (error) return <ErrorMessage title="..." message="..." onRetry={...} />
```

### Loading State
```tsx
if (isLoading) return <ProductCardSkeletons count={12} />
```

### Empty State
```tsx
if (!data?.length) return <EmptyState title="..." message="..." />
```

### Form Submission
```tsx
const mutation = useSubmitContact();
const onSubmit = async (data) => {
  await mutation.mutateAsync(data);
  // Handle success
};
```

## Important Notes

- Always check API is running before dev work
- Use `.env.local` for environment variables
- Never hardcode API URLs or data
- Keep components focused and reusable
- Write semantic HTML
- Test before committing

## File Naming Conventions

- **Components**: `ComponentName.tsx`
- **Pages**: `page.tsx`, `layout.tsx`
- **Services**: `api.ts`
- **Hooks**: `index.ts` (exported as named exports)
- **Types**: `index.ts`
- **Utils**: `index.ts`

## Color & Typography

### Colors
- Primary Orange: `#f97316` (Tailwind: orange-500)
- Dark Charcoal: `#1e293b` (Tailwind: slate-900)
- Gray Accent: `#64748b` (Tailwind: slate-500)

### Typography
- Font Family: Geist (imported from next/font/google)
- Headings: Bold weights
- Body: Regular weights
- Scale: Tailwind typography scale

## When Stuck

1. Check README.md
2. Look at similar components
3. Check TypeScript errors
4. Verify API responses in browser DevTools
5. Check browser console for errors
6. Verify `.env.local` configuration

---

**Last Updated**: May 2026
**Maintained by**: Development Team
**For questions**: Refer to README.md or code comments
