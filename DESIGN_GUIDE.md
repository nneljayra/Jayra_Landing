🎨 JAYRA LENN BAKESHOP - VISUAL DESIGN GUIDE

════════════════════════════════════════════════════════════════════════

COLOR PALETTE

Primary Colors:
┌─────────────────────┐
│ Amber 900: #78350F  │  ← Dark text, headings
│ Amber 700: #B45309  │  ← Main accent
│ Orange 600: #D97706 │  ← Secondary accent
│ Yellow 400: #FBBF24 │  ← Highlights
└─────────────────────┘

Background Gradients:
┌──────────────────────────────┐
│ Amber 50 → Orange 50 → Yellow 50
│ Creates warm, inviting feel
└──────────────────────────────┘

Status Indicators:
┌─────────────────────────────────┐
│ ✓ Green   - Completed/Success   │
│ ⟳ Blue    - Processing/Loading  │
│ ⏳ Yellow  - Pending/Warning     │
│ ✈ Purple  - Shipped/Sent        │
│ ✗ Red     - Error/Danger        │
└─────────────────────────────────┘

════════════════════════════════════════════════════════════════════════

TYPOGRAPHY

Headings:
╔═══════════════════════════════╗
║ Jayra Lenn                    ║  Font-size: text-7xl/8xl
║ (Gradient text)               ║  Font-weight: 900 (black)
║                               ║  Color: Amber to Orange
╚═══════════════════════════════╝

Subheadings:
╔═══════════════════════════════╗
║ Dashboard                     ║  Font-size: text-4xl/5xl
║ (Professional serif)          ║  Font-weight: 800 (bold)
║                               ║  Color: Amber 900
╚═══════════════════════════════╝

Body Text:
┌───────────────────────────────┐
│ Regular text for content      │  Font-size: text-base
│ Professional appearance       │  Font-weight: 400-600
│ Clear hierarchy               │  Color: Amber/Orange 700-900
└───────────────────────────────┘

Labels & Tags:
┌───────────────────────────────┐
│ SMALL CAPS LABEL              │  Font-size: text-xs/sm
│ Tracking-widest               │  Font-weight: 600-700
│ Uppercase styling             │  Color: Amber 600
└───────────────────────────────┘

════════════════════════════════════════════════════════════════════════

COMPONENT STYLES

Buttons:

Primary Button (Call-to-Action):
┌─────────────────────────────────────┐
│    ▓ Order Now                      │
│  Gradient: Amber 700 → Orange 600   │
│  Text: White                        │
│  Padding: px-10 py-4                │
│  Border-radius: Full                │
│  Hover: Scale 1.05 + shadow         │
│  Tap: Scale 0.95                    │
└─────────────────────────────────────┘

Secondary Button:
┌─────────────────────────────────────┐
│    ○ Sign In                        │
│  Background: White                  │
│  Text: Amber 900                    │
│  Border: 2px Amber 700              │
│  Padding: px-10 py-4                │
│  Border-radius: Full                │
│  Hover: bg-amber-50                 │
└─────────────────────────────────────┘

Cards:

Stat Card:
┌──────────────────────────────┐
│  Total Revenue               │  ← Label (amber-600 uppercase)
│  $12,485                     │  ← Value (text-3xl bold)
│  +12.5% from last month      │  ← Change (green/red)
│                              │
│  💰                          │  ← Icon (text-4xl)
└──────────────────────────────┘
Background: White
Border: 1px Amber 100
Shadow: lg
Hover: shadow-xl

Product Card:
┌──────────────────────────────┐
│           🥐                 │  ← Emoji (text-6xl)
│                              │
│  Classic Croissant           │  ← Name (font-bold)
│  Pastry                      │  ← Category (sm text)
│  ──────────────────────────  │
│  Price: $4.50  Stock: 156    │  ← Details grid
│  Sales: 342  ↑ 12%           │  ← Metrics
│  ────────────────────────────│
│  [Edit]  [Delete]            │  ← Actions
└──────────────────────────────┘

Order Row:
┌──────────────────────────────────────────────────┐
│ #1001  │ Sarah  │ 05/15 │ 3 │ $45.50 │ ✓Complete│
│        │ Johnson│       │   │        │ Green    │
└──────────────────────────────────────────────────┘
Hover: bg-amber-50
Alternate rows: Subtle striping

Form Input:
┌────────────────────────────────┐
│  Email Address                 │  ← Label (sm font-semibold)
│ ┌──────────────────────────┐  │
│ │ your@email.com           │  │  Input field
│ └──────────────────────────┘  │
│                                │
└────────────────────────────────┘
Border: 2px Amber 200
Focus: Ring-2 Amber 500
Rounded: xl
Padding: p-3

════════════════════════════════════════════════════════════════════════

LAYOUT PATTERNS

Card Grid:
┌─────────────────────────────────────┐
│ ┌─────────┐  ┌─────────┐            │
│ │ Card 1  │  │ Card 2  │  ...       │
│ └─────────┘  └─────────┘            │
│ ┌─────────┐  ┌─────────┐            │
│ │ Card 3  │  │ Card 4  │  ...       │
│ └─────────┘  └─────────┘            │
└─────────────────────────────────────┘
Mobile: 1 column
Tablet: 2 columns
Desktop: 3-4 columns

Chart Container:
┌────────────────────────────────────────┐
│  📊 Sales Trend                        │
│                                        │
│   ╱╲                                   │
│  ╱  ╲    ╱─────                       │
│ ╱    ╲  ╱                              │
│        ╱                               │
│                                        │
│  Jan  Feb  Mar  Apr  May  Jun         │
└────────────────────────────────────────┘
Background: White
Border: 1px Amber 100
Height: 300-400px
Padding: p-8

Sidebar:
┌──────────────────┬───────────────────┐
│ Jayra Lenn       │                   │
│ BAKESHOP         │   Main Content    │
│                  │                   │
│ 📊 Dashboard     │                   │
│ 📦 Orders        │                   │
│ 🍰 Products      │                   │
│ 📈 Analytics     │                   │
│ ⚙️  Settings     │                   │
│                  │                   │
│ ════════════     │                   │
│ [Logout]         │                   │
└──────────────────┴───────────────────┘
Width: w-64 (fixed)
Mobile: Hidden (hamburger)
Background: White
Border-right: 2px Amber 100
Shadow: lg

════════════════════════════════════════════════════════════════════════

SPACING SYSTEM

Margin/Padding Scale:
┌──────────────────────────────────┐
│ p-2, p-4   - Small elements      │
│ p-6, p-8   - Card content        │
│ p-10       - Large sections      │
│ gap-4, gap-6, gap-8 - Between    │
│ mb-8, mb-12 - Section spacing    │
└──────────────────────────────────┘

Border Radius:
┌──────────────────────────────────┐
│ rounded-lg (md)   - Inputs       │
│ rounded-xl (lg)   - Cards        │
│ rounded-2xl (2xl) - Large cards  │
│ rounded-full      - Buttons      │
└──────────────────────────────────┘

Box Shadow:
┌──────────────────────────────────┐
│ shadow-lg   - Card default       │
│ shadow-xl   - Hover state        │
│ No shadow   - Minimalist         │
└──────────────────────────────────┘

════════════════════════════════════════════════════════════════════════

ANIMATIONS & TRANSITIONS

Page Entrance:
┌──────────────────────────────┐
│ Opacity: 0 → 1               │  Duration: 0.8s
│ Y Position: +50px → 0        │  Easing: easeOut
│ Stagger: 0.1s between items  │
└──────────────────────────────┘

Button Hover:
┌──────────────────────────────┐
│ Scale: 1.00 → 1.05           │
│ Shadow: md → xl              │
│ Duration: Instant            │
└──────────────────────────────┘

Button Tap:
┌──────────────────────────────┐
│ Scale: 1.05 → 0.95           │
│ Duration: Instant            │
└──────────────────────────────┘

Tab Switch:
┌──────────────────────────────┐
│ Opacity: 0 → 1               │
│ Y Position: +20px → 0        │
│ Content: Staggered children  │
└──────────────────────────────┘

Floating Elements:
┌──────────────────────────────┐
│ Animation: infinite           │
│ Duration: 20s                 │
│ Delay: 0s, 2s, 4s             │
│ Scale & Y oscillation         │
└──────────────────────────────┘

════════════════════════════════════════════════════════════════════════

RESPONSIVE BREAKPOINTS

Mobile First:
┌─────────────────────────────────────────┐
│ Default: < 640px                        │
│ ├─ Single column layouts                │
│ ├─ Full-width forms                     │
│ ├─ Hidden elements                      │
│ └─ Stacked navigation                   │
└─────────────────────────────────────────┘

Tablet:
┌─────────────────────────────────────────┐
│ md: 768px - 1024px                      │
│ ├─ 2-column layouts                     │
│ ├─ Sidebar becomes visible              │
│ ├─ Balanced spacing                     │
│ └─ Medium text sizes                    │
└─────────────────────────────────────────┘

Desktop:
┌─────────────────────────────────────────┐
│ lg: > 1024px                            │
│ ├─ 3-4 column layouts                   │
│ ├─ Full dashboard display               │
│ ├─ Maximum information density          │
│ └─ Large comfortable spacing            │
└─────────────────────────────────────────┘

════════════════════════════════════════════════════════════════════════

ACCESSIBILITY

Contrast Ratios:
✓ Text: WCAG AA standard (4.5:1 minimum)
✓ Headings: High contrast maintained
✓ Buttons: Clearly distinguishable
✓ Links: Underline on hover

Focus States:
✓ Visible focus rings (2px Amber 500)
✓ All interactive elements focusable
✓ Tab order logical
✓ Keyboard navigation supported

ARIA Labels:
✓ Icons have alt text
✓ Buttons have clear labels
✓ Form fields properly labeled
✓ Status messages announced

════════════════════════════════════════════════════════════════════════

ICON USAGE

Dashboard Icons:
📊 Dashboard
📦 Orders
🍰 Products
📈 Analytics
⚙️  Settings
🔔 Notifications
🚪 Logout

Product Icons:
🥐 Croissant
🍞 Bread
🧁 Cupcake
🍩 Donut
🌀 Cinnamon
🎂 Cake

Status Icons:
✓ Complete (Green)
⟳ Processing (Blue)
⏳ Pending (Yellow)
✈️ Shipped (Purple)

════════════════════════════════════════════════════════════════════════

BRAND PERSONALITY

Professional
✓ Clean layouts
✓ Organized information
✓ Business-focused

Warm & Inviting
✓ Amber/orange colors
✓ Rounded elements
✓ Friendly language

Modern & Fresh
✓ Smooth animations
✓ Contemporary design
✓ Interactive elements

Trustworthy
✓ Clear hierarchy
✓ Consistent styling
✓ Professional typography

════════════════════════════════════════════════════════════════════════

USAGE GUIDELINES

DO ✓
• Use amber/orange for main actions
• Maintain consistent spacing
• Use icons for visual clarity
• Animate user interactions
• Keep text readable
• Use appropriate colors
• Group related items
• Provide feedback

DON'T ✗
• Mix too many colors
• Use small, unreadable text
• Remove hover states
• Use extreme animations
• Overload with information
• Ignore mobile users
• Break the grid system
• Skip accessibility

════════════════════════════════════════════════════════════════════════
