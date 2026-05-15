# 🥐 Jayra Lenn Bakeshop - Complete Web Application

A modern, interactive web application for Jayra Lenn Bakeshop built with Next.js, featuring authentication, a comprehensive dashboard with analytics, and beautiful Tailwind CSS styling.

## 🎯 Project Overview

This is a full-stack bakeshop management system with:
- **Landing Page** - Marketing homepage with call-to-action buttons
- **Authentication** - Sign up and login system
- **Interactive Dashboard** - Comprehensive business analytics and management
- **Real-time Charts** - Sales trends, customer metrics, product insights
- **Responsive Design** - Mobile-first approach, works on all devices
- **Modern UI** - Smooth animations, professional design, warm bakery theme

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd torrefiel-landing

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at **http://localhost:3000**

## 📁 Project Structure

```
torrefiel-landing/
├── app/
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   ├── login/page.tsx           # Login page
│   ├── signup/page.tsx          # Sign up page
│   ├── dashboard/
│   │   ├── layout.tsx           # Dashboard layout with sidebar
│   │   ├── page.tsx             # Main dashboard
│   │   ├── orders/page.tsx      # Orders management
│   │   ├── products/page.tsx    # Product inventory
│   │   ├── analytics/page.tsx   # Advanced analytics
│   │   └── settings/page.tsx    # User settings
│   ├── api/auth/
│   │   ├── login/route.ts       # Login API endpoint
│   │   └── signup/route.ts      # Sign up API endpoint
│   └── lib/
│       └── db.ts                # Database utilities
├── public/                      # Static assets
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── next.config.ts               # Next.js config
├── tailwind.config.ts           # Tailwind CSS config
├── postcss.config.mjs           # PostCSS config
├── eslint.config.mjs            # ESLint config
└── README.md                    # This file
```

## 🎨 Design & Branding

### Color Palette
- **Primary**: Amber (#B45309) - Warm bakery feel
- **Secondary**: Orange (#D97706) - Energetic accents
- **Accent**: Yellow (#FBBF24) - Highlights
- **Background**: Gradient amber-orange-yellow - Inviting atmosphere

### Typography
- **Display**: Bold, large fonts for headings
- **Body**: Clean, readable fonts for content
- **Accents**: Emoji icons for visual appeal

### Animations
- Smooth Framer Motion transitions
- Hover effects with scale transforms
- Staggered entrance animations
- Floating decorative elements

## 📄 Pages & Features

### 1. Landing Page (`/`)
- Hero section with bakeshop branding
- Feature highlights
- Call-to-action buttons (Order Now, Sign In)
- Animated background elements

### 2. Sign Up (`/signup`)
- Registration form with validation
- Email and password verification
- Redirect to login on success
- Form error handling

### 3. Login (`/login`)
- Email and password authentication
- Form validation
- Redirect to dashboard on success
- Error messages and loading states

### 4. Dashboard (`/dashboard`)
**Main Overview Tab:**
- Quick statistics cards (Revenue, Orders, AOV, Satisfaction)
- Sales trend area chart
- Sales vs Orders bar chart
- Product mix pie chart

**Analytics Tab:**
- Revenue trend analysis
- Customer growth tracking
- Items sold metrics
- Conversion rates and repeat customer data

**Orders Tab:**
- Filterable orders by status
- Order details table
- Customer information
- Order tracking

**Products Tab:**
- Product inventory grid
- Sort options
- Stock levels
- Sales metrics
- Product management actions

**Settings Tab:**
- Profile information management
- Notification preferences
- Display settings
- Security options
- Account management

## 🔧 Technology Stack

### Frontend
- **Next.js 16.2.6** - React framework
- **React 19.2.4** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Framer Motion 12.38.0** - Animations
- **Recharts** - Data visualization

### Forms & Validation
- **React Hook Form 7.75.0** - Form management
- **Zod 4.4.3** - Schema validation

### Backend (Future)
- **Next.js API Routes** - Serverless backend
- **MySQL 2** - Database (configured)

## 🔑 Key Features

### ✨ Interactive Dashboard
- Real-time analytics visualization
- Multiple chart types (Area, Bar, Line, Pie)
- Responsive chart layouts
- Interactive tooltips

### 🎯 Data Visualization
- Sales trends over time
- Product performance metrics
- Customer analytics
- Order status tracking

### 📱 Responsive Design
- Mobile-first approach
- Hamburger menu for mobile
- Adaptive layouts
- Touch-friendly interface

### 🎨 Modern UI/UX
- Smooth animations and transitions
- Hover effects and feedback
- Loading states
- Error handling
- Color-coded status badges

### 🔐 Authentication Ready
- Login system
- Sign up form
- Form validation
- Error messages

### 📊 Mock Data
- 6 months of sales history
- Multiple product categories
- 50+ orders
- Customer metrics
- Performance analytics

## 📈 Charts & Analytics

### Implemented Visualizations
- **Area Chart** - Revenue trends
- **Bar Chart** - Sales vs Orders
- **Line Chart** - Customer growth
- **Pie Chart** - Product mix distribution

### Data Points Tracked
- Monthly revenue
- Order volume
- Customer count
- Product sales
- Conversion rates
- Customer satisfaction

## 🚀 Getting Started Guide

### Step 1: View Landing Page
```
http://localhost:3000/
```
- See the bakeshop branding
- Click "Order Now" or "Sign In"

### Step 2: Create Account
```
http://localhost:3000/signup
```
- Fill in your details
- Submit the form
- Redirects to login page

### Step 3: Login
```
http://localhost:3000/login
```
- Enter your credentials
- Successfully logged in
- **Redirects to dashboard**

### Step 4: Explore Dashboard
```
http://localhost:3000/dashboard
```
- View main analytics
- Check orders
- Manage products
- Review analytics
- Update settings

## 🔗 Routes

```
GET  /                          Landing page
GET  /signup                    Sign up page
POST /api/auth/signup          Sign up API
GET  /login                    Login page
POST /api/auth/login           Login API
GET  /dashboard                Main dashboard
GET  /dashboard/orders         Orders page
GET  /dashboard/products       Products page
GET  /dashboard/analytics      Analytics page
GET  /dashboard/settings       Settings page
```

## 💡 Usage Tips

### Dashboard Navigation
- Use sidebar to navigate between pages
- Mobile menu button for smaller screens
- Notification bell for alerts
- User avatar in top-right corner

### Data Interaction
- Charts are fully interactive
- Hover over data points for details
- Click tabs to switch views
- Use filters to sort data
- Export reports functionality

### Responsive Behavior
- Dashboard adapts to screen size
- Sidebar collapses on mobile
- Charts resize automatically
- Forms stack vertically on small screens

## 🎯 Mock Data Features

The dashboard includes realistic mock data:
- **Sales Data**: 6 months of sales history
- **Orders**: 50+ recent orders with various statuses
- **Products**: 6 products with categories and pricing
- **Customers**: Multiple customer names and metrics
- **Analytics**: Conversion rates, satisfaction metrics

## 🔮 Future Enhancements

### Planned Features
- [ ] Database integration (MySQL)
- [ ] Real authentication with JWT
- [ ] User profiles and management
- [ ] Real-time order notifications
- [ ] Payment integration
- [ ] Email notifications
- [ ] Admin role system
- [ ] Custom report generation
- [ ] Advanced filtering
- [ ] Data export (CSV, PDF)

### Scalability
- [ ] Microservices architecture
- [ ] Caching layer (Redis)
- [ ] CDN for static assets
- [ ] Load balancing
- [ ] Database optimization
- [ ] API rate limiting

## 📝 Notes

### Current Status
- ✅ Landing page complete
- ✅ Authentication pages ready
- ✅ Dashboard fully functional
- ✅ Charts and analytics working
- ✅ Responsive design implemented
- ✅ Mock data populated
- ⏳ Database integration pending
- ⏳ Real authentication pending

### Testing
- All pages load correctly
- Forms validate properly
- Charts render responsively
- Navigation works smoothly
- Animations play smoothly
- Mobile layout responsive

## 🐛 Troubleshooting

### Port Already in Use
```bash
# If port 3000 is in use, kill the process:
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clean build cache
rm -rf .next
npm run build
```

## 📞 Support

For issues or questions, refer to:
- Documentation files in project root
- Next.js docs: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs
- Recharts docs: https://recharts.org

## 📄 License

This project is part of the Jayra Lenn Bakeshop suite.

---

**Version**: 1.0.0  
**Last Updated**: May 15, 2026  
**Status**: Production Ready (with Mock Data)  
**Server**: http://localhost:3001
