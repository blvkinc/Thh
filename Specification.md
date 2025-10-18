# Super Admin Dashboard - UI Specification Document

**Project:** The Healing Hub  
**Version:** 1.0  
**Date:** October 18, 2025  
**Document Type:** UI Requirements Specification

---

## 1. Dashboard Overview

The Super Admin Dashboard serves as the master control panel for The Healing Hub platform, providing comprehensive oversight of users, content, bookings, finances, and analytics. The interface should prioritize clarity, quick access to critical information, and efficient workflow management.

---

## 2. Layout Structure

### 2.1 Primary Layout
- **Header:** Platform branding, admin profile, notifications, logout
- **Sidebar Navigation:** Primary navigation menu (collapsible)
- **Main Content Area:** Dashboard widgets and data displays
- **Footer:** Version info, quick links to documentation

### 2.2 Responsive Behavior
- Desktop-first design (minimum 1366px width recommended)
- Sidebar collapses to icons on smaller screens
- Widgets stack vertically on tablet/mobile views

---

## 3. Dashboard Components

### 3.1 Key Performance Indicators (KPIs) Section

**Location:** Top of dashboard, immediately below header

**Layout:** Horizontal row of 4 metric cards

#### Card 1: Total Active Users
- **Display Elements:**
  - Large number showing total active users
  - Breakdown by type:
    - Customers (with count)
    - Practitioners (with count)
    - Wellness Centers (with count)
  - Trend indicator (up/down arrow with percentage change)
  - Time period label (e.g., "vs. last month")
- **Visual Style:** Card with icon (user group symbol)
- **Interactivity:** Click to view detailed user analytics

#### Card 2: Booking Conversion Rate
- **Display Elements:**
  - Large percentage display (e.g., "24.5%")
  - Label: "Booking Conversion Rate"
  - Mini line chart showing trend over last 7-30 days
  - Comparison text (e.g., "+2.3% from last period")
- **Visual Style:** Card with icon (conversion funnel)
- **Interactivity:** Click to view full conversion analytics

#### Card 3: Total Platform Revenue
- **Display Elements:**
  - Large currency amount (e.g., "£124,567")
  - Time period selector (This Month/This Quarter/This Year)
  - Small bar chart showing revenue by week/month
  - Growth indicator
- **Visual Style:** Card with icon (currency symbol)
- **Interactivity:** Click to view detailed financial reports

#### Card 4: User Satisfaction (NPS)
- **Display Elements:**
  - Large NPS score (e.g., "72")
  - Visual gauge/meter showing score range
  - Category label (Excellent/Good/Needs Improvement)
  - Trend indicator
- **Visual Style:** Card with icon (satisfaction meter)
- **Interactivity:** Click to view detailed satisfaction reports

**Design Notes:**
- Use consistent card sizing (equal width)
- Color coding: Green for positive metrics, red for negative, neutral for stable
- Subtle animations on hover
- Loading skeleton for async data

---

### 3.2 Approval Queue Section

**Location:** Left column, below KPIs

**Layout:** Tabbed interface or accordion-style expandable sections

#### Section Header
- **Display Elements:**
  - Title: "Approval Queue"
  - Total pending items badge (red notification badge)
  - Quick filter dropdown (All/Urgent/Recent)

#### Tab 1: Pending Wellness Centers
- **Display Elements:**
  - List view showing:
    - Center name
    - Submission date
    - Location
    - Status indicator (New/Under Review)
    - Preview thumbnail/logo
  - Action buttons for each item:
    - "Review" (primary button)
    - Quick approve/reject icons
  - Pagination or "Load More" if list exceeds 10 items
  - Empty state message if no pending items

#### Tab 2: Pending Success Stories
- **Display Elements:**
  - List view showing:
    - Story title/excerpt (truncated)
    - Submitted by (user name)
    - Submission date
    - Therapy type tag
  - Action buttons:
    - "Review" (opens modal/side panel)
    - Quick approve/reject icons
  - Filtering options (by therapy type, date)

**Design Notes:**
- Use notification badges to show pending counts
- Highlight urgent/time-sensitive items
- Provide bulk action capabilities (approve/reject multiple)
- Include timestamps showing "2 hours ago" style formatting

---

### 3.3 User Management Section

**Location:** Right column, parallel to Approval Queue

**Layout:** Compact widget with search and quick actions

#### Components:
1. **Search Bar**
   - **Display Elements:**
     - Prominent search input field
     - Placeholder text: "Search by name or email..."
     - Search icon
     - Advanced filter button (opens modal)
   - **Functionality:**
     - Autocomplete suggestions as user types
     - Displays user type (Customer/Practitioner/Center) in results
     - Keyboard navigation support

2. **Quick Action Buttons**
   - **Buttons:**
     - "View All Customers" (with customer count badge)
     - "Manage Practitioners" (with practitioner count badge)
     - "Manage Centers" (with center count badge)
   - **Visual Style:**
     - Icon + text buttons
     - Distinct color for each user type
     - Hover state with elevated shadow

3. **Recent User Activity**
   - **Display Elements:**
     - Mini list of last 5 user actions
     - User avatar, name, action type, timestamp
     - Link to full user profile

**Design Notes:**
- Search should be persistent and easily accessible
- Buttons should be clearly distinguished by user type
- Consider adding "Create New User" quick action

---

### 3.4 Recent Activity Feed

**Location:** Center column, below KPIs

**Layout:** Scrollable feed/timeline view

#### Display Elements:
- **Activity Items (each showing):**
  - Activity icon (color-coded by type)
  - Activity description text
  - Actor name (user/practitioner/center)
  - Timestamp (relative time)
  - Quick action link if applicable
  
- **Activity Types:**
  - New user registrations (blue icon)
  - Recent bookings (green icon)
  - Cancellations (orange icon)
  - Disputes (red icon)
  - Other platform events

#### Features:
- **Filter Controls:**
  - Filter by activity type (dropdown or toggle buttons)
  - Date range selector
  - Search within activity

- **Interactivity:**
  - Click activity to view details
  - Quick actions (e.g., "Resolve Dispute" button on dispute items)
  - Infinite scroll or pagination
  - Real-time updates (new activities appear with subtle animation)

#### Visual Design:
- Timeline-style layout with connecting lines
- Icons in circles with colored backgrounds
- Alternating subtle background shades for readability
- "Load More" or auto-loading
- Empty state when no activities

**Design Notes:**
- Limit initial display to 10-15 items
- Prioritize critical activities (disputes) at top
- Include refresh button for manual updates
- Add "Mark as Reviewed" functionality

---

### 3.5 Financial Overview Section

**Location:** Below Activity Feed or in dedicated tab

**Layout:** Dashboard widget with summary cards and quick links

#### Components:

1. **Total Commissions Earned Card**
   - **Display Elements:**
     - Large currency amount
     - Label: "Commissions This Month"
     - Comparison to previous month
     - Mini bar chart showing daily earnings
   - **Visual Style:** Prominent card with currency icon

2. **Pending Payouts Card**
   - **Display Elements:**
     - Total amount owed to practitioners and centers
     - Breakdown:
       - Amount to Practitioners
       - Amount to Centers
     - Number of pending payout requests
   - **Visual Style:** Card with alert/notification styling
   - **Action Button:** "Process Payouts" (primary action)

3. **Quick Links Section**
   - **Links:**
     - "View All Transactions" (opens transaction table)
     - "Generate Financial Reports" (opens report wizard)
     - "Manage Payment Settings" (Stripe configuration)
     - "View Refund Requests"
   
4. **Financial Snapshot**
   - **Visual Elements:**
     - Donut chart or pie chart showing revenue breakdown
     - Categories: Commissions, Refunds, Pending
     - Legend with percentages

**Design Notes:**
- Use visual hierarchy to highlight pending actions
- Include export functionality for financial data
- Color-code financial health (green for healthy, red for issues)
- Provide date range selector for historical views

---

### 3.6 Content & Media Management Section

**Location:** Bottom section or dedicated tab

**Layout:** Action-oriented widget with shortcuts

#### Components:

1. **Quick Action Buttons**
   - **Buttons:**
     - "+ Add New Article/Video" (primary CTA)
     - "Manage Therapies"
     - "Review Pending Content"
   - **Visual Style:**
     - Large, icon-based buttons
     - Grid layout (3 columns)
     - Hover state with description tooltip

2. **Content Statistics**
   - **Display Elements:**
     - Total articles published
     - Total videos available
     - Total therapies listed
     - Pending content count (with badge)

3. **Recent Content Activity**
   - **Display Elements:**
     - Last 5 published/updated content items
     - Thumbnail/preview
     - Title, author, date
     - View/edit quick actions

**Design Notes:**
- Make content creation highly accessible
- Include content calendar view option
- Show pending items that need review prominently
- Provide bulk management capabilities

---

## 4. Navigation & Information Architecture

### 4.1 Sidebar Navigation Menu

**Primary Menu Items:**
1. **Dashboard** (home icon) - default view
2. **Users**
   - All Users
   - Customers
   - Practitioners
   - Wellness Centers
3. **Bookings**
   - All Bookings
   - Pending Approvals
   - Cancellations & Disputes
4. **Finances**
   - Transactions
   - Payouts
   - Commission Settings
   - Reports
5. **Content**
   - Therapies
   - Articles & Media
   - Success Stories
6. **Analytics**
   - Platform Metrics
   - User Behavior
   - Financial Reports
7. **Settings**
   - Platform Configuration
   - Payment Integration
   - Email Templates
   - Admin Accounts

**Visual Design:**
- Icon + text for each menu item
- Active state highlighting
- Collapsible submenu items
- Notification badges for items needing attention

---

## 5. Interaction Patterns

### 5.1 Data Loading States
- Skeleton loaders for cards and lists
- Spinner for full-page loads
- Progress indicators for long operations

### 5.2 Notifications
- Toast notifications for success/error messages
- Badge indicators for pending items
- Optional browser notifications for critical events

### 5.3 Modals & Side Panels
- Side panel for detailed views (user profiles, booking details)
- Modal dialogs for confirmations and forms
- Breadcrumb navigation within nested views

### 5.4 Data Tables
- Sortable columns
- Filterable headers
- Row actions (view, edit, delete)
- Bulk selection capabilities
- Export options (CSV, PDF)
- Pagination with items-per-page selector

---

## 6. Visual Design Guidelines

### 6.1 Color Scheme
- **Primary Color:** Brand blue (for primary actions)
- **Success:** Green (for approvals, positive metrics)
- **Warning:** Orange (for pending, needs attention)
- **Danger:** Red (for disputes, critical issues)
- **Neutral:** Gray scale (for backgrounds, borders, text)

### 6.2 Typography
- **Headers:** Bold, clear hierarchy (H1-H6)
- **Body Text:** Readable font size (14-16px)
- **Data/Numbers:** Larger, bold emphasis
- **Labels:** Smaller, uppercase for categorization

### 6.3 Spacing & Layout
- Consistent padding and margins (8px grid system)
- Card-based layout with subtle shadows
- Adequate whitespace for breathing room
- Responsive grid system

### 6.4 Icons & Imagery
- Consistent icon library (e.g., Lucide, Font Awesome)
- Meaningful icons for all actions
- Avatar placeholders for users without images
- Loading states for images

---

## 7. Accessibility Requirements

- **WCAG 2.1 AA Compliance:**
  - Sufficient color contrast ratios
  - Keyboard navigation support
  - Screen reader compatibility
  - Focus indicators on interactive elements
  - Alt text for images and icons
  - Semantic HTML structure

- **Usability:**
  - Clear error messages
  - Form validation feedback
  - Undo capabilities for critical actions
  - Confirmation dialogs for destructive actions

---

## 8. Performance Considerations

- Lazy loading for images and heavy components
- Pagination for large data sets
- Caching for frequently accessed data
- Optimistic UI updates where appropriate
- Debounced search inputs
- Efficient data fetching (load only visible data)

---

## 9. Priority Features Matrix

### High Priority (MVP):
- KPI cards display
- Approval queue (Wellness Centers, Success Stories)
- User search functionality
- Recent activity feed
- Financial overview basics
- Content management shortcuts

### Medium Priority:
- Advanced filtering and sorting
- Bulk actions
- Real-time updates
- Detailed analytics views
- Export capabilities

### Low Priority (Nice-to-Have):
- Customizable dashboard layouts
- Dark mode
- Advanced data visualizations
- Email notifications configuration
- Activity log export

---

## 10. Technical Notes

### 10.1 Data Refresh
- Dashboard should refresh key metrics every 5-10 minutes
- Real-time updates for activity feed (WebSocket or polling)
- Manual refresh button available
- Last updated timestamp displayed

### 10.2 State Management
- Use in-memory state management (React state/context)
- **Do not use localStorage or sessionStorage** (not supported in artifact environment)
- Cache API responses appropriately
- Handle loading, error, and empty states

### 10.3 API Integration
- RESTful endpoints for data fetching
- Error handling with user-friendly messages
- Retry logic for failed requests
- Rate limiting considerations

---

## 11. Future Enhancements

- Customizable dashboard widgets (drag-and-drop)
- Advanced reporting with custom date ranges
- Automated alerts and notifications
- Integration with analytics tools (Google Analytics)
- Multi-language support
- Role-based dashboard variations
- Mobile app companion

---

**Document End**

This specification provides a comprehensive guide for implementing the Super Admin Dashboard UI. All components should be developed with scalability, usability, and maintainability in mind.