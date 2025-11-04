# Google AI Studio Build Prompt for EduSwap Somalia

## Project Overview
Create a modern, full-stack educational marketplace platform called **EduSwap Somalia** - a Vinted-style C2C marketplace specifically designed for buying and selling educational materials in Somalia.

## Core Concept
A peer-to-peer marketplace that connects students, parents, and educators across Somalia to trade textbooks, school supplies, uniforms, and educational electronics. The platform prioritizes local transactions, affordability, and accessibility.

## Technical Requirements

### Technology Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend Services**: Firebase (All-in-one solution)
  - **Authentication**: Firebase Auth with Google OAuth and Email/Password
  - **Database**: Cloud Firestore
  - **Storage**: Firebase Storage for images
  - **Hosting**: Firebase Hosting or Vercel
- **UI Components**: Lucide React icons

### Firebase Integration
Since we're using Firebase as the all-in-one backend service:
1. Firebase Authentication for user management
2. Cloud Firestore for real-time database
3. Firebase Storage for product images
4. Firebase Security Rules for data protection

## Key Features to Implement

### 1. User Authentication & Profiles
- Google Sign-In (OAuth 2.0)
- Email/Password registration and login
- User profiles with:
  - Display name
  - Profile photo
  - Location (Somali cities)
  - Join date
  - List of active listings
- User verification system (future enhancement)

### 2. Product Listings
**Create Listing Form:**
- Product title (required)
- Detailed description (required)
- Price in USD (required)
- Category selection:
  - Textbooks
  - School Supplies
  - Electronics (calculators, tablets)
  - Uniforms
  - Other
- Condition:
  - New
  - Like New
  - Good
  - Fair
- Multiple image uploads (up to 5 images)
- Location (city selector)
- Grade level (if applicable)

**Listing Display:**
- Grid view with thumbnail, title, price, condition badge
- List view option
- Hover effects and smooth transitions
- "Featured" or "New" badges

### 3. Marketplace & Search
**Search & Filter:**
- Search bar with real-time suggestions
- Filter by:
  - Category
  - Price range
  - Condition
  - Location
  - Grade level
- Sort by:
  - Recently listed
  - Price (low to high / high to low)
  - Condition

**Product Detail Page:**
- Full image gallery with zoom
- Complete product information
- Seller information card
- "Contact Seller" button
- Similar items recommendations
- Share functionality

### 4. Messaging System (Basic)
- Direct messaging between buyers and sellers
- Message notifications
- Conversation history
- Product reference in messages

### 5. User Dashboard
**My Listings:**
- View all active listings
- Edit listings
- Mark as sold
- Delete listings

**Saved Items:**
- Bookmark favorite products
- Quick access to saved searches

### 6. Categories Page
Dedicated page showcasing all categories with:
- Category icons
- Item counts
- Quick navigation
- Featured items per category

### 7. Homepage
**Hero Section:**
- Compelling headline about the platform
- Call-to-action buttons (Browse / Start Selling)
- Trust indicators (user count, successful trades)

**Featured Sections:**
- Recently listed items
- Popular categories
- Success stories / testimonials
- How it works (3-step guide)

**Stats Section:**
- Total items listed
- Active users
- Successful trades
- User satisfaction rate

## Design Guidelines

### Visual Style
- Modern, clean interface
- Mobile-first responsive design
- Color scheme: Blue and Purple gradients (trust and education)
- Generous whitespace
- High-quality placeholder images
- Smooth animations and transitions

### UI Components
- Navigation bar with:
  - Logo
  - Search bar
  - User menu
  - "Sell" button (prominent)
  - Messages icon with badge
- Footer with:
  - About links
  - Contact information
  - Social media
  - Terms & Privacy
- Product cards with hover effects
- Modal dialogs for forms
- Toast notifications for actions

### Responsive Behavior
- Mobile: Single column, bottom navigation
- Tablet: 2-column grid
- Desktop: 3-4 column grid
- Hamburger menu for mobile

## Data Models

### User Document (Firestore)
```typescript
{
  uid: string
  email: string
  displayName: string
  photoURL: string | null
  location: string
  createdAt: timestamp
  verified: boolean
  rating: number
}
```

### Product Document (Firestore)
```typescript
{
  id: string
  title: string
  description: string
  price: number
  category: string
  condition: string
  imageUrls: string[]
  location: string
  gradeLevel: string | null
  sellerId: string
  sellerName: string
  status: 'active' | 'sold' | 'pending'
  createdAt: timestamp
  updatedAt: timestamp
  views: number
}
```

### Message Document (Firestore)
```typescript
{
  id: string
  conversationId: string
  senderId: string
  receiverId: string
  productId: string
  message: string
  timestamp: timestamp
  read: boolean
}
```

## Security Considerations

### Firebase Security Rules
- Users can only edit their own profile
- Users can only create/edit/delete their own listings
- All users can read public product listings
- Messages are only accessible to sender and receiver
- Images must be uploaded by authenticated users

### Data Validation
- Client-side validation for all forms
- Server-side validation via Firebase Rules
- Image size limits (max 5MB per image)
- Rate limiting for listings (prevent spam)

## User Flow Examples

### Creating a Listing
1. User clicks "Sell" button
2. Authentication check (redirect to login if needed)
3. Fill out listing form with images
4. Preview listing
5. Submit → Firebase creates document
6. Redirect to listing detail page
7. Success notification

### Making a Purchase Inquiry
1. Browse marketplace or search
2. Click on product card
3. View full product details
4. Click "Contact Seller"
5. Authentication check
6. Send message
7. Receive confirmation

## Additional Features (Future)

### Phase 2 Enhancements
- Push notifications
- In-app messaging with real-time updates
- Payment integration (mobile money)
- Delivery tracking
- Rating and review system
- Dispute resolution
- Admin dashboard
- Analytics and insights
- Bulk upload for sellers
- API for mobile apps

### Localization
- Somali language support
- Arabic language support
- Currency conversion
- Local payment methods (Zaad, EVC Plus)

## Success Metrics
- User registrations
- Active listings
- Successful transactions
- User engagement (messages, searches)
- Page views and bounce rate
- Mobile vs desktop usage

## Deployment Instructions

### Firebase Setup
1. Create Firebase project
2. Enable Authentication (Google + Email/Password)
3. Create Firestore database
4. Set up Firebase Storage
5. Configure security rules
6. Add web app to project

### Environment Variables
```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### Deployment
- Deploy to Vercel or Firebase Hosting
- Connect custom domain
- Set up analytics
- Enable monitoring

## Key Differentiators
1. **Education-Focused**: Specialized for educational materials only
2. **Local Context**: Designed for Somali market and culture
3. **Accessibility**: Simple, intuitive interface
4. **Mobile-First**: Optimized for mobile devices
5. **Community-Driven**: Built for peer-to-peer trust
6. **Free to Use**: No listing fees or commissions

## Call to Action
Build a platform that empowers Somali students and families to access affordable educational resources while creating a sustainable marketplace for learning materials. Make education more accessible, one book at a time.

---

## Google AI Studio Specific Instructions

When using this prompt in Google AI Studio:

1. **Start with**: "Create a Next.js application for an educational marketplace platform with the following specifications..."

2. **Request structure**: Ask for the complete project structure including:
   - All page components
   - Layout components
   - Firebase configuration
   - Context providers
   - Utility functions
   - TypeScript types

3. **Iterative approach**: You can break this into phases:
   - Phase 1: Basic structure + Authentication
   - Phase 2: Product listings + Marketplace
   - Phase 3: Messaging + Profile
   - Phase 4: Polish + Deploy

4. **Specify Firebase**: Make it clear you want Firebase for all backend services, not a custom backend

5. **Request code quality**: Ask for:
   - TypeScript throughout
   - Proper error handling
   - Loading states
   - Responsive design
   - Accessible components
   - SEO optimization

6. **Testing guidance**: Request basic testing setup if needed

Use this comprehensive prompt to get a production-ready educational marketplace platform!
