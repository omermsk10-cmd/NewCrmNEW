# LeadFlow CRM - Complete File Index

## 🚀 Project Overview
**124 files | 23,788 lines | Next.js 15 + TypeScript + Supabase**

---

## 📦 Download Options

1. **ORGANIZED_CODE.md** - All source code in one markdown file (743KB)
2. **leadflow-crm-complete.zip** - Complete project archive (225KB)

---

## 📁 Complete File Structure

### Configuration Files (Root)
```
├── .env                          # Supabase credentials
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── next.config.ts                # Next.js config
├── components.json               # shadcn/ui config
├── eslint.config.mjs             # ESLint config
├── postcss.config.mjs            # PostCSS config
├── netlify.toml                  # Netlify deploy config
└── README.md                     # Project readme
```

### App Pages (src/app/)
```
├── layout.tsx                    # Root layout with providers
├── page.tsx                      # Landing page
├── globals.css                   # Global styles
├── global-error.tsx              # Error boundary
├── favicon.ico                   # App icon
│
├── login/page.tsx                # Login page
├── signup/page.tsx               # Signup page
├── forgot-password/page.tsx      # Password reset
│
├── (dashboard)/
│   ├── layout.tsx                # Dashboard layout with sidebar
│   ├── dashboard/page.tsx        # Main dashboard with metrics
│   ├── leads/page.tsx            # Leads management (search, filter, CRUD)
│   ├── pipeline/page.tsx         # Kanban pipeline board
│   ├── forms/
│   │   ├── page.tsx              # Forms list
│   │   ├── new/page.tsx          # Create new form
│   │   └── [id]/edit/page.tsx    # Edit form
│   └── technician/
│       ├── jobs/page.tsx         # Jobs list
│       ├── quotes/
│       │   ├── page.tsx          # Quotes list
│       │   ├── new/page.tsx      # Create quote
│       │   ├── [id]/page.tsx     # View quote
│       │   └── [id]/edit/page.tsx # Edit quote
│       └── invoices/
│           ├── page.tsx          # Invoices list
│           ├── new/page.tsx      # Create invoice
│           ├── [id]/page.tsx     # View invoice
│           └── [id]/edit/page.tsx # Edit invoice
│
└── forms/[id]/embed/page.tsx     # Public form embed page
```

### Components (src/components/)
```
├── layout/
│   ├── Layout.tsx                # Main layout wrapper
│   ├── Header.tsx                # Top navigation bar
│   └── Sidebar.tsx               # Left sidebar navigation
│
├── providers/
│   ├── Providers.tsx             # Combined providers
│   ├── AuthProvider.tsx          # Auth state management
│   ├── ToastProvider.tsx         # Toast notifications
│   └── ProtectedRoute.tsx        # Auth route protection
│
├── BusinessSettingsModal.tsx     # Business settings editor
├── ErrorReporter.tsx             # Error reporting component
├── ExportOptionsModal.tsx        # Export configuration modal
├── InvoicePreviewModal.tsx       # Invoice preview
├── InvoiceTemplate.tsx           # Invoice PDF template
├── LeadClosingModal.tsx          # Lead closing workflow
├── QuotePreviewModal.tsx         # Quote preview
└── QuoteTemplate.tsx             # Quote PDF template
```

### UI Components (src/components/ui/)
**70+ Radix UI components:**
```
├── accordion.tsx                 # Collapsible sections
├── alert-dialog.tsx              # Confirmation dialogs
├── alert.tsx                     # Alert messages
├── aspect-ratio.tsx              # Aspect ratio container
├── avatar.tsx                    # User avatars
├── badge.tsx                     # Status badges
├── breadcrumb.tsx                # Breadcrumb navigation
├── button-group.tsx              # Button groups
├── button.tsx                    # Button component
├── calendar.tsx                  # Date calendar
├── card.tsx                      # Card container
├── carousel.tsx                  # Image carousel
├── chart.tsx                     # Recharts wrapper
├── checkbox.tsx                  # Checkbox input
├── collapsible.tsx               # Collapsible content
├── command.tsx                   # Command palette
├── context-menu.tsx              # Right-click menus
├── DatePicker.tsx                # Date picker
├── dialog.tsx                    # Modal dialogs
├── drawer.tsx                    # Slide-out drawer
├── dropdown-menu.tsx             # Dropdown menus
├── empty.tsx                     # Empty state
├── field.tsx                     # Form field wrapper
├── form.tsx                      # React Hook Form wrapper
├── hover-card.tsx                # Hover popover
├── input-group.tsx               # Input with addons
├── input-otp.tsx                 # OTP input
├── input.tsx                     # Text input
├── item.tsx                      # List item
├── kbd.tsx                       # Keyboard shortcut
├── label.tsx                     # Form label
├── menubar.tsx                   # Menu bar
├── Modal.tsx                     # Custom modal
├── navigation-menu.tsx           # Navigation menu
├── pagination.tsx                # Pagination controls
├── popover.tsx                   # Popover container
├── progress.tsx                  # Progress bar
├── radio-group.tsx               # Radio buttons
├── resizable.tsx                 # Resizable panels
├── scroll-area.tsx               # Custom scrollbar
├── select.tsx                    # Select dropdown
├── separator.tsx                 # Divider line
├── sheet.tsx                     # Slide-out sheet
├── sidebar.tsx                   # Sidebar component
├── skeleton.tsx                  # Loading skeleton
├── slider.tsx                    # Range slider
├── sonner.tsx                    # Toast wrapper
├── spinner.tsx                   # Loading spinner
├── switch.tsx                    # Toggle switch
├── table.tsx                     # Data table
├── tabs.tsx                      # Tab panels
├── textarea.tsx                  # Textarea input
├── TimePicker.tsx                # Time picker
├── toggle-group.tsx              # Toggle button group
├── toggle.tsx                    # Toggle button
└── tooltip.tsx                   # Tooltips
```

### Library Files (src/lib/)
```
├── api.ts                        # All API functions for Supabase
├── supabase.ts                   # Supabase client setup
├── utils.ts                      # Utility functions
├── leadExport.ts                 # CSV/Excel/PDF/JSON export
├── pdfGenerator.ts               # PDF generation utilities
├── webhook.ts                    # Webhook handlers
└── hooks/
    └── use-mobile.tsx            # Mobile detection hook
```

### Types (src/types/)
```
└── index.ts                      # All TypeScript types/interfaces
```

### Database (supabase/migrations/)
```
├── 20260202095543_create_business_and_technicians_tables.sql
├── 20260202095605_create_leads_table.sql
├── 20260202095624_create_forms_tables.sql
├── 20260202095648_create_quotes_tables.sql
├── 20260202095714_create_invoices_tables.sql
├── 20260203034948_fix_form_submissions_security.sql
└── 20260203035204_add_form_submission_tracking.sql
```

### Public Assets (public/)
```
├── file.svg
├── globe.svg
├── next.svg
├── vercel.svg
└── window.svg
```

---

## 🔑 Key Features by File

### Dashboard & Analytics
- `src/app/(dashboard)/dashboard/page.tsx` - Metrics, profit analysis, recent activity

### Lead Management
- `src/app/(dashboard)/leads/page.tsx` - Full CRUD, search, filter, notes, export
- `src/components/LeadClosingModal.tsx` - Deal closing workflow with parts tracking
- `src/components/ExportOptionsModal.tsx` - Flexible export options
- `src/lib/leadExport.ts` - Multi-format export (CSV/Excel/PDF/JSON)

### Pipeline
- `src/app/(dashboard)/pipeline/page.tsx` - Drag-and-drop Kanban board

### Forms Builder
- `src/app/(dashboard)/forms/page.tsx` - List all forms
- `src/app/(dashboard)/forms/new/page.tsx` - Visual form builder
- `src/app/(dashboard)/forms/[id]/edit/page.tsx` - Edit forms
- `src/app/forms/[id]/embed/page.tsx` - Public embeddable forms

### Quotes System
- `src/app/(dashboard)/technician/quotes/page.tsx` - Quotes list
- `src/app/(dashboard)/technician/quotes/new/page.tsx` - Create quote
- `src/app/(dashboard)/technician/quotes/[id]/page.tsx` - View quote
- `src/app/(dashboard)/technician/quotes/[id]/edit/page.tsx` - Edit quote
- `src/components/QuoteTemplate.tsx` - PDF template
- `src/components/QuotePreviewModal.tsx` - Preview modal

### Invoices System
- `src/app/(dashboard)/technician/invoices/page.tsx` - Invoices list
- `src/app/(dashboard)/technician/invoices/new/page.tsx` - Create invoice
- `src/app/(dashboard)/technician/invoices/[id]/page.tsx` - View invoice
- `src/app/(dashboard)/technician/invoices/[id]/edit/page.tsx` - Edit invoice
- `src/components/InvoiceTemplate.tsx` - PDF template
- `src/components/InvoicePreviewModal.tsx` - Preview modal

### Authentication
- `src/app/login/page.tsx` - Login page
- `src/app/signup/page.tsx` - Registration
- `src/app/forgot-password/page.tsx` - Password reset
- `src/components/providers/AuthProvider.tsx` - Auth context
- `src/components/providers/ProtectedRoute.tsx` - Route protection

### API & Database
- `src/lib/api.ts` - 50+ API functions for all CRUD operations
- `src/lib/supabase.ts` - Supabase client configuration
- `supabase/migrations/*.sql` - Database schema migrations

---

## 📊 Code Statistics

| Metric | Count |
|--------|-------|
| Total Files | 124 |
| Total Lines | 23,788 |
| TypeScript Files | 104 |
| SQL Migrations | 7 |
| UI Components | 70+ |
| App Pages | 20+ |

---

## 🛠 Technology Stack

**Frontend:**
- Next.js 15.3.8 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4

**Backend:**
- Supabase (PostgreSQL)
- Row Level Security (RLS)
- Supabase Auth

**UI Library:**
- Radix UI (70+ components)
- Lucide Icons
- Framer Motion
- Sonner (Toast)

**Forms:**
- React Hook Form
- Zod Validation

**Export:**
- jsPDF (PDF generation)
- html2canvas (HTML to PDF)
- xlsx (Excel export)

**Dev Tools:**
- ESLint
- Turbopack
- Netlify (deployment)

---

## 🚀 Quick Start

1. **Extract the ZIP** or use ORGANIZED_CODE.md
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up environment variables** (already in .env):
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - DATABASE_URL

4. **Run migrations** (already applied to Supabase)

5. **Start development server:**
   ```bash
   npm run dev
   ```

6. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📝 Notes

- All database migrations are in `supabase/migrations/`
- RLS policies are enabled on all tables
- Authentication uses Supabase Auth
- Forms are embeddable via iframe
- PDF generation works client-side
- Export supports CSV, Excel, PDF, JSON

---

**Generated:** 2026-02-04
**Total Size:** 743KB (uncompressed) | 225KB (compressed)
