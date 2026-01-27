# Awesome Ecommerce

A modern, full-featured e-commerce website built with Next.js 14, React, and TypeScript. This project demonstrates a complete shopping experience with cart management, product browsing, and responsive design.

## Features

### 🛒 Shopping Cart
- Add products to cart from product list or detail pages
- Manage cart items with quantity controls (increase/decrease)
- Remove individual items or clear entire cart
- Persistent cart storage using localStorage
- Real-time cart item count badge in header
- Total price calculation

### 📦 Product Management
- Browse products on dedicated products page
- View detailed product information on individual product pages
- Dynamic routing for product details (`/products/[id]`)
- Product categories and descriptions
- Responsive product grid layout

### 🎨 User Experience
- Toast notifications for user actions (add to cart, remove items, etc.)
- Loading states for async operations
- Responsive design for mobile, tablet, and desktop
- Accessible UI with ARIA labels and semantic HTML
- SEO optimized with proper metadata

### 🏠 Homepage
- Hero section with call-to-action
- Feature highlights (Fast Shipping, Quality Products, Easy Returns)
- Clean and modern design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: React 18
- **State Management**: React Context API
- **Styling**: CSS with CSS Variables
- **Storage**: localStorage for cart persistence

## Project Structure

```
awesome-ecommerce/
├── app/
│   ├── cart/
│   │   └── page.tsx          # Cart page
│   ├── products/
│   │   ├── [id]/
│   │   │   └── page.tsx      # Product detail page
│   │   └── page.tsx          # Products listing page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Homepage
├── components/
│   ├── Cart.tsx              # Cart component
│   ├── Header.tsx            # Navigation header
│   └── Toast.tsx             # Toast notification component
├── contexts/
│   ├── CartContext.tsx       # Cart state management
│   └── ToastContext.tsx      # Toast notifications
├── lib/
│   ├── products.ts           # Product data and utilities
│   └── utils.ts              # Utility functions (formatPrice, etc.)
└── types/
    └── product.ts            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18.17.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/awesome-ecommerce.git
cd awesome-ecommerce
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Key Features Implementation

### Cart Context Provider
The cart state is managed globally using React Context API, allowing cart access from any component. Cart data persists in localStorage.

### Toast Notifications
User-friendly toast notifications provide feedback for all cart operations (add, remove, clear) and other user actions.

### Responsive Design
The application is fully responsive with breakpoints for:
- Desktop (default)
- Tablet (768px and below)
- Mobile (480px and below)

### Accessibility
- Semantic HTML elements (article, section, nav)
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- [ ] User authentication
- [ ] Payment integration
- [ ] Product search and filtering
- [ ] Product reviews and ratings
- [ ] Order history
- [ ] Admin dashboard
- [ ] API integration for products
- [ ] Image upload for products
- [ ] Multi-language support
