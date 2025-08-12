# Custmax Website Builder

A Next.js application for creating websites with AI-powered tools and subscription management.

## 🚀 Features Implemented

### 1. Domain Availability Check
- Input domain name with `.chtrak.com` extension
- Real-time domain availability validation
- Visual feedback with green/red icons
- Error handling for API failures

### 2. Authentication Integration
- Login dialog automatically appears for unauthenticated users
- Integration with NextAuth.js
- Session management across the application

### 3. Plan Selection Interface
- **Regular Plans:**
  - Free Plan (Basic features)
  - Premium Plan ($9.99/mo or $83.92/yr - 30% discount)
  - Premium+ Plan ($19.98/mo or $167.83/yr - 30% discount)
- **Value-Added Services:**
  - Social Media Automation ($9.99/mo)
  - Email Marketing ($9.99/mo) 
  - SEO Optimization ($9.99/mo)
- Interactive plan selection with pricing calculator
- Multiple add-on services support

### 4. Payment Processing
- Stripe integration for secure payments
- Automatic redirection to payment processor
- Session-based payment tracking
- Payment confirmation handling

### 5. Website Creation Workflow
- Automatic website creation after successful payment
- WordPress site provisioning
- Admin credentials generation
- Direct access to admin panel

### 6. User Interface
- Responsive design with Tailwind CSS
- Modern UI components with Shadcn/UI
- Loading states and error handling
- Step-by-step workflow guidance

## 🛠 Technical Implementation

### Architecture
- **Frontend:** Next.js 14 with App Router
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS + Shadcn/UI components
- **Authentication:** NextAuth.js
- **Payment:** Stripe Elements
- **TypeScript:** Full type safety

### Key Components
- `DomainCheck` - Domain availability validation
- `PlanSelection` - Subscription plan interface
- `WebsiteCreated` - Success page with admin credentials
- `PaymentSuccess` - Payment confirmation and website creation

### API Integration
All backend APIs are defined in `src/lib/api.ts`:
- Domain availability checking
- User authentication
- Subscription management
- Payment processing
- Website creation

### State Management
Redux slices handle:
- Website creation workflow (`websiteSlice.ts`)
- UI state management (`uiSlice.ts`)
- Authentication state
- Domain and payment tracking

## 🔧 Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create `.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8080
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3001
   ```

3. **Start Development Server:**
   ```bash
   npm run dev
   ```

4. **Backend Integration:**
   - Ensure Spring Boot backend is running on port 8080
   - API endpoints should match the interfaces in `src/lib/api.ts`

## 📱 User Flow

1. **Domain Entry:** User enters desired domain name
2. **Authentication:** Login prompt if not authenticated
3. **Domain Check:** System validates domain availability
4. **Plan Selection:** User selects base plan and add-ons
5. **Payment:** Redirect to Stripe for secure payment
6. **Website Creation:** Automatic WordPress site provisioning
7. **Completion:** Display admin credentials and site URL

## 🎯 API Endpoints Required

The application expects these backend endpoints:

- `POST /api/domains/availability` - Check domain availability
- `POST /api/users/login` - User authentication
- `POST /api/users/register` - User registration
- `POST /api/subscriptions/plan` - Create subscription
- `POST /api/payment/confirm` - Confirm payment
- `POST /api/websites/create` - Create website

## 🔒 Security Features

- JWT-based authentication
- Secure payment processing with Stripe
- API request authentication
- Input validation and sanitization
- Error handling and user feedback

## 📊 State Management

The application uses Redux Toolkit for predictable state management:
- Centralized domain and payment state
- Async thunks for API calls
- Loading states and error handling
- Persistent user session

## 🎨 UI/UX Features

- Modern, responsive design
- Loading indicators for all async operations
- Error states with user-friendly messages
- Step-by-step progress indication
- Mobile-first responsive layout
