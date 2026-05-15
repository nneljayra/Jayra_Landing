// DASHBOARD STRUCTURE REFERENCE

app/
├── dashboard/
│   ├── layout.tsx           // Main dashboard layout with sidebar
│   ├── page.tsx             // Main dashboard (overview + analytics)
│   ├── orders/
│   │   └── page.tsx         // Orders management page
│   ├── products/
│   │   └── page.tsx         // Product inventory page
│   ├── analytics/
│   │   └── page.tsx         // Advanced analytics page
│   └── settings/
│       └── page.tsx         // User settings & preferences

// ROUTES:
- http://localhost:3001/                    // Landing page
- http://localhost:3001/signup              // Sign up page
- http://localhost:3001/login               // Login page
- http://localhost:3001/dashboard           // Main dashboard
- http://localhost:3001/dashboard/orders    // Orders page
- http://localhost:3001/dashboard/products  // Products page
- http://localhost:3001/dashboard/analytics // Analytics page
- http://localhost:3001/dashboard/settings  // Settings page

// FEATURES BREAKDOWN:

Dashboard Main Page (/dashboard):
├── Quick Stats Cards (4)
│   ├── Total Revenue
│   ├── Total Orders
│   ├── Average Order Value
│   └── Customer Satisfaction
├── Tab Navigation (5 tabs)
│   ├── Overview
│   ├── Analytics
│   ├── Products
│   ├── Orders
│   └── Custom
├── Sales Trend Chart (Area)
├── Sales & Orders Chart (Bar)
└── Product Mix Chart (Pie)

Orders Page (/dashboard/orders):
├── Filter Tabs (All, Completed, Processing, Pending, Shipped)
└── Orders Table
    ├── Order ID
    ├── Customer Name
    ├── Date
    ├── Items Count
    ├── Total Amount
    ├── Status Badge
    └── View Action

Products Page (/dashboard/products):
├── Sort Options (Sales, Price, Stock)
├── Add Product Button
└── Product Grid (6 cards)
    ├── Product Image (Emoji)
    ├── Name & Category
    ├── Price & Stock
    ├── Monthly Sales
    ├── Trend Indicator
    ├── Edit Button
    └── Delete Button

Analytics Page (/dashboard/analytics):
├── Revenue Trend Chart (Area)
├── Customer Growth Chart (Line)
├── Items Sold Chart (Bar)
└── Metrics Cards (3)
    ├── Average Revenue/Day
    ├── Total Customers
    └── Average Order Value

Settings Page (/dashboard/settings):
├── Profile Information Section
│   ├── Full Name
│   ├── Email
│   ├── Phone
│   └── Location
├── Notification Settings
│   ├── Push Notifications Toggle
│   └── Email Alerts Toggle
├── Display Settings
│   └── Dark Mode Toggle
├── Security Section
│   ├── Change Password
│   └── Two-Factor Authentication
└── Danger Zone
    └── Delete Account

Sidebar Navigation (Dashboard Layout):
├── Logo (Jayra Lenn Bakeshop)
├── Navigation Items (5)
│   ├── Dashboard (📊)
│   ├── Orders (📦)
│   ├── Products (🍰)
│   ├── Analytics (📈)
│   └── Settings (⚙️)
└── Logout Button

Top Navigation Bar:
├── Menu Toggle (Mobile)
├── Notification Bell (🔔)
└── User Avatar (JL)

// COLOR PALETTE:

Primary Colors:
- Amber 900: #78350F (Dark text)
- Amber 700: #B45309 (Main accent)
- Orange 600: #D97706 (Secondary accent)
- Orange 50: #FEF3C7 (Light background)
- Amber 50: #FAF8F1 (Very light background)
- Yellow 600: #FBBF24 (Highlights)

Status Colors:
- Green: Completed orders
- Blue: Processing orders
- Yellow: Pending orders
- Purple: Shipped orders

// ANIMATIONS:

- Framer Motion staggered entrance animations
- Scale transforms on buttons (1.05 on hover, 0.95 on tap)
- Smooth transitions on all interactive elements
- Gradient animations on text
- Floating blob decorations with animation-delay
- Smooth scroll behaviors

// RESPONSIVE DESIGN:

Mobile (< 768px):
- Full-width layout
- Sidebar collapses to hamburger menu
- Single column for stat cards
- Stacked tabs

Tablet (768px - 1024px):
- 2-column layout where applicable
- Sidebar visible
- Side-by-side charts

Desktop (> 1024px):
- Full dashboard layout
- 4-column stat cards
- Side-by-side analytics
- Complete sidebar navigation

// TECHNOLOGIES USED:

Frontend:
✓ Next.js 16.2.6
✓ React 19.2.4
✓ TypeScript
✓ Tailwind CSS 4
✓ Framer Motion 12.38.0
✓ Recharts (Charts library)

Forms & Validation:
✓ React Hook Form 7.75.0
✓ Zod 4.4.3

// CURRENT STATUS:

✅ All pages created and functional
✅ Charts and graphs implemented
✅ Responsive design implemented
✅ Mock data populated
✅ Animations and transitions added
✅ Color scheme applied consistently
✅ Navigation system working
✅ Server running on localhost:3001

// TO CONNECT TO DATABASE:

1. Replace mock data with API calls
2. Update login redirect to set authentication token
3. Add middleware for protected routes
4. Connect database queries in API routes
5. Implement real-time data updates
6. Add error handling and loading states
