# MyPimes - Debt-Based Crowdfunding Platform

A comprehensive crowdfunding platform designed for small businesses, featuring TikTok-style video showcases and innovative investment pools.

## Features

### Core Functionalities

1. **Video Feed & Project Showcase**
   - TikTok-style vertical scrolling video feed
   - Auto-play videos with custom controls
   - Project information overlay with funding progress
   - Quick investment actions

2. **Advanced Ranking & Search System**
   - Five ranking categories:
     - Most Funded
     - Highest ROI
     - Newly Listed
     - Nearly Complete
     - Trending
   - Full-text search with filters
   - Sort by location, status, ROI, and funding range

3. **Investor Dashboard**
   - Key metrics display (total invested, active investments, expected returns)
   - Portfolio diversification charts
   - Investment history timeline
   - Detailed investment management

4. **Creator Portal**
   - Multi-step project creation wizard
   - Video and image upload functionality
   - Real-time funding progress tracking
   - Project analytics dashboard

5. **Investment Pools (Innovative Feature)**
   - Create collaborative investment groups
   - Pool funds for larger opportunities
   - Member management and contribution tracking
   - Proportional return sharing

6. **Admin Panel**
   - Platform statistics overview
   - User management with role assignment
   - Project status management
   - KYC verification tracking

### Security Features

- JWT-based authentication with automatic token refresh
- Multi-layer route protection (middleware, layout, component)
- Role-based access control (USER, CREATOR, ADMIN)
- Input validation (client and server-side)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: SWR for data fetching
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Notifications**: Sonner

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see API documentation)
4. Run development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

\`\`\`
app/
├── (auth)/          # Authentication pages
├── (platform)/      # Protected platform routes
├── admin/           # Admin panel
components/
├── dashboard/       # Dashboard components
├── projects/        # Project-related components
├── pools/           # Investment pool components
├── search/          # Search and filter components
lib/
├── api/            # API client functions
├── hooks/          # Custom React hooks
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
\`\`\`

## API Integration

The platform integrates with a backend API for:
- User authentication and management
- Project CRUD operations
- Investment processing
- File uploads (videos and images)
- Admin operations

See the API constraints documentation for detailed endpoint specifications.

## Design System

- **Primary Color**: Blue (#0066FF) - Trust & finance
- **Success Color**: Green (#10B981) - Funded/approved states
- **Warning Color**: Orange (#F59E0B) - Pending actions
- **Fonts**: Inter (UI), Manrope (headings)

## License

MIT
