# Burger Beans Café - Product Requirements Document

## Project Overview
**Project Name:** Burger Beans Café Website  
**Type:** Premium Modern Café Landing Page & Online Ordering Platform  
**Created:** March 19, 2026  
**Status:** MVP Complete (Frontend with Mock Data)

## Original Problem Statement
Create a premium, modern, mobile-friendly website for a café named "Burger Beans Café" with:
- Theme: Modern street-food café
- Colors: Orange (#ff7b00), black, white, light cream
- Pages: Home, Menu, Online Order, About Us, Contact
- Features: Online ordering system with cart, menu display, contact information, reviews

## User Personas
1. **Hungry Customer** - Quick ordering, easy navigation, clear prices
2. **First-time Visitor** - Learn about café, view menu, see reviews
3. **Regular Customer** - Fast repeat ordering, loyalty features
4. **Mobile User** - Seamless mobile experience, WhatsApp ordering

## Architecture & Tech Stack
- **Frontend:** React 19, Tailwind CSS, Shadcn UI
- **Routing:** React Router DOM
- **State Management:** Local Storage for cart
- **UI Components:** Custom components with Shadcn base
- **Toast Notifications:** Sonner
- **Fonts:** Inter (Google Fonts)
- **Backend:** FastAPI (Not yet implemented)
- **Database:** MongoDB (Not yet implemented)

## What's Been Implemented ✅

### Phase 1: Frontend with Mock Data (March 19, 2026)

**Core Features:**
1. ✅ **Homepage**
   - Hero section with brand tagline and CTA buttons
   - Why Choose Us section with 3 feature cards
   - Signature items preview with image cards
   - Customer reviews section (4 reviews)
   - Call-to-action section

2. ✅ **Menu Page**
   - Search functionality for menu items
   - Category filters (All, Burgers, Wraps, Meals, Shakes)
   - Grid layout with 32 menu items
   - Add to Cart functionality
   - Price display on cards

3. ✅ **Online Ordering System**
   - Shopping cart with quantity controls
   - Add/Remove items from cart
   - Cart persistence using localStorage
   - Checkout form (Name, Phone, Address)
   - Payment method selection (COD/UPI)
   - Order confirmation flow
   - Cart count badge in navbar

4. ✅ **About Page**
   - Brand story section
   - Values section with 4 value cards
   - Statistics showcase
   - Call-to-action section

5. ✅ **Contact Page**
   - Contact form with validation
   - Contact information display
   - WhatsApp integration button
   - Google Maps embed
   - Opening hours display

6. ✅ **Navigation & Layout**
   - Sticky navbar with cart indicator
   - Mobile-responsive hamburger menu
   - Footer with quick links and social media
   - Smooth scrolling and animations

**Design Implementation:**
- ✅ Orange (#ff7b00) brand color throughout
- ✅ Modern card-based UI with shadows and hover effects
- ✅ Smooth transitions and micro-animations
- ✅ Mobile-first responsive design
- ✅ Inter font family for modern typography
- ✅ Real product images from café
- ✅ Instagram and social media integration

**Data (Mock):**
- 11 Burgers (₹40 - ₹100)
- 4 Wraps (₹50 - ₹80)
- 6 Meals & Add-ons (₹20 - ₹89)
- 11 Shakes (₹40 - ₹70)
- Real contact info: Phone (075575 51824), Address (Delhi), Instagram (@burger_beansofficial)

## API Contracts (To Be Implemented)

### Menu APIs
```
GET /api/menu/items - Get all menu items
GET /api/menu/items/:id - Get single item
GET /api/menu/categories - Get categories
POST /api/menu/search - Search menu items
```

### Order APIs
```
POST /api/orders - Create new order
GET /api/orders/:id - Get order details
PATCH /api/orders/:id/status - Update order status
GET /api/orders/user/:userId - Get user orders
```

### Contact APIs
```
POST /api/contact/message - Submit contact form
POST /api/contact/subscribe - Newsletter subscription
```

## Prioritized Backlog

### P0 (Critical - Next Phase)
- [ ] Backend API development (FastAPI)
- [ ] MongoDB database setup and models
- [ ] Order management system
- [ ] Admin dashboard for order tracking
- [ ] Replace mock data with real API calls
- [ ] Phone number verification via OTP

### P1 (High Priority)
- [ ] User authentication system
- [ ] Order history for returning customers
- [ ] Real-time order status updates
- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Email notifications for orders
- [ ] WhatsApp order notifications

### P2 (Medium Priority)
- [ ] Customer reviews and ratings system
- [ ] Favorites/Wishlist functionality
- [ ] Promo codes and discounts
- [ ] Order tracking map
- [ ] Gallery with more café images
- [ ] Blog section for updates

### P3 (Nice to Have)
- [ ] Loyalty rewards program
- [ ] Table reservation system
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Analytics dashboard
- [ ] Push notifications

## Next Tasks
1. **Backend Development**
   - Set up FastAPI endpoints for menu, orders, and contact
   - Create MongoDB models for Menu, Orders, Users, Reviews
   - Implement CRUD operations
   - Add authentication middleware

2. **Frontend-Backend Integration**
   - Remove mock.js and connect to real APIs
   - Add loading states and error handling
   - Implement proper form validation
   - Add API error toasts

3. **Testing**
   - API endpoint testing
   - End-to-end order flow testing
   - Mobile responsiveness testing
   - Cross-browser compatibility

4. **Deployment Preparation**
   - Environment configuration
   - API documentation
   - Admin credentials setup
   - Production optimization

## Current Limitations (Mock Data)
- Orders are simulated (not saved to database)
- No real payment processing
- No order confirmation emails/SMS
- No admin panel to manage orders
- Search is client-side only
- No user accounts or order history

## Success Metrics (To Track Post-Launch)
- Order conversion rate
- Average order value
- Page load time < 2 seconds
- Mobile traffic percentage
- Cart abandonment rate
- Customer satisfaction score
