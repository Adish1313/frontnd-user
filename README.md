# 🛍️ E-Commerce User Frontend

A modern, production-ready e-commerce frontend built with React, TypeScript, Tailwind CSS, and Zustand.

## ✨ Features

### Core Functionality

- ✅ **User Authentication** - Register, Login, Logout with JWT
- ✅ **Product Browsing** - Search, Filter, Sort products
- ✅ **Shopping Cart** - Add, Update, Remove items
- ✅ **Order Management** - Place orders, View order history
- ✅ **User Profile** - Update profile, Change password
- ✅ **Wishlist** - Save favorite products
- ✅ **Responsive Design** - Mobile-first approach

### Technical Features

- ✅ **State Management** - Zustand with persistence
- ✅ **API Integration** - Axios with interceptors
- ✅ **Type Safety** - Full TypeScript coverage
- ✅ **Modern UI** - Tailwind CSS with custom components
- ✅ **Animations** - Framer Motion for smooth transitions
- ✅ **Toast Notifications** - React Toastify
- ✅ **Protected Routes** - Auth guards
- ✅ **Error Handling** - Comprehensive error boundaries

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20.x
- npm or yarn
- Backend API running on port 3008

### Installation

```bash
# Navigate to the project directory
cd /data/E-commerce/User-Frontend/user

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── api/                    # API configuration
│   └── axios.ts           # Axios instance with interceptors
├── components/            # React components
│   ├── common/           # Reusable components
│   │   ├── ProductCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── EmptyState.tsx
│   │   └── ...
│   └── layout/           # Layout components
│       ├── Header.tsx
│       ├── Footer.tsx
│       ├── Sidebar.tsx
│       └── CartDrawer.tsx
├── constants/            # App constants
│   └── constants.ts     # API URLs, messages, routes
├── pages/               # Page components
│   ├── Home.tsx
│   ├── Products.tsx
│   ├── ProductDetails.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Orders.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   └── Profile.tsx
├── services/            # API services
│   ├── authService.ts
│   ├── productService.ts
│   ├── cartService.ts
│   └── orderService.ts
├── store/               # Zustand stores
│   └── index.ts        # Auth, Cart, UI, Wishlist stores
├── types/               # TypeScript types
│   └── index.ts
├── utils/               # Utility functions
│   └── helpers.ts
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## 🎨 Design System

### Colors

- **Primary**: Blue (#2563EB)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Gray Scale**: Tailwind Gray

### Typography

- **Font Family**: System fonts (sans-serif)
- **Headings**: Bold, larger sizes
- **Body**: Regular weight, readable sizes

### Components

- **Buttons**: Primary, Secondary, Outline variants
- **Cards**: Rounded corners, subtle shadows
- **Inputs**: Rounded, focus states
- **Badges**: Status indicators

## 🔐 Authentication Flow

1. User registers/logs in
2. JWT token stored in localStorage
3. Token attached to all API requests
4. Auto-logout on token expiry (401 response)
5. Protected routes redirect to login

## 🛒 Shopping Flow

1. Browse products
2. Add to cart
3. View cart
4. Proceed to checkout
5. Enter shipping details
6. Place order
7. View order confirmation

## 📦 State Management

### Auth Store

- User data
- Authentication token
- Login/logout actions

### Cart Store

- Cart items
- Item count
- Total price
- Add/update/remove actions

### UI Store

- Loading states
- Sidebar/drawer states
- Modal states

### Wishlist Store

- Saved products
- Add/remove actions

## 🔧 API Integration

### Endpoints Used

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/products` - Get products list
- `GET /api/products/:id` - Get product details
- `GET /api/cart` - Get user cart
- `POST /api/cart/items` - Add to cart
- `PATCH /api/cart/items/:id` - Update cart item
- `DELETE /api/cart/items/:id` - Remove from cart
- `POST /api/orders` - Place order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

## 🎯 Key Components to Complete

### High Priority

1. **ProductCard** - Display product with image, price, add to cart
2. **ProductGrid** - Grid layout for products with loading states
3. **FilterSidebar** - Category, price, brand filters
4. **CartDrawer** - Slide-in cart preview
5. **Pagination** - Navigate through product pages

### Pages

1. **Home** - Hero, featured products, categories
2. **Products** - Product listing with filters
3. **ProductDetails** - Detailed product view
4. **Cart** - Shopping cart management
5. **Checkout** - Order placement
6. **Orders** - Order history
7. **Login/Register** - Authentication forms
8. **Profile** - User account management

## 🧪 Testing Checklist

- [ ] User registration
- [ ] User login/logout
- [ ] Product browsing
- [ ] Product search
- [ ] Product filtering
- [ ] Add to cart
- [ ] Update cart quantity
- [ ] Remove from cart
- [ ] Place order
- [ ] View orders
- [ ] Update profile
- [ ] Change password
- [ ] Responsive design (mobile/tablet/desktop)
- [ ] Error handling
- [ ] Loading states
- [ ] Empty states

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Create `.env` file:

```env
VITE_API_HOST=https://your-api-domain.com/api/v1
VITE_IS_ENCRYPTION=false
```

## 📝 Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Implement proper error handling
- Add loading states for async operations
- Use constants for strings and URLs

### Component Structure

```tsx
import React from 'react';
import { /* imports */ } from 'library';

interface ComponentProps {
  // props definition
}

const Component: React.FC<ComponentProps> = ({ props }) => {
  // hooks
  // handlers
  // effects

  return (
    // JSX
  );
};

export default Component;
```

### State Management

- Use Zustand for global state
- Use local state for component-specific data
- Persist auth and cart state
- Clear state on logout

## 🐛 Common Issues & Solutions

### Issue: 401 Unauthorized

**Solution**: Token expired, user will be auto-logged out

### Issue: CORS Error

**Solution**: Ensure backend CORS is configured for frontend origin

### Issue: Images not loading

**Solution**: Check image URLs and CSP headers

### Issue: Cart not updating

**Solution**: Verify cart API endpoints and state updates

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [Axios](https://axios-http.com/docs/intro)
- [React Router](https://reactrouter.com)

## 🤝 Contributing

1. Follow the existing code structure
2. Maintain type safety
3. Add proper error handling
4. Test thoroughly before committing
5. Update documentation

## 📄 License

This project is proprietary and confidential.

## 👥 Support

For issues or questions, contact the development team.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
