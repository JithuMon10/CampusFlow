# CampusHub Frontend Development Guide

**For the Frontend Team** | Last Updated: 2026-01-29

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Design System](#design-system)
4. [Module Breakdown](#module-breakdown)
5. [Component Architecture](#component-architecture)
6. [API Integration](#api-integration)
7. [Development Workflow](#development-workflow)

---

## 🎯 Project Overview

**CampusHub** is a unified campus coordination platform with 4 integrated modules:

| Module | Your Responsibility | Priority |
|--------|---------------------|----------|
| **CampusFlow** | Backend team building | Module 1 |
| **ShareSpace** | **YOU BUILD THIS** | Module 2 |
| **TaskStream** | TBD | Module 3 |
| **AutoFlow** | TBD | Module 4 |

---

## 🛠️ Technology Stack

### Core Technologies
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules + CSS Variables
- **State Management**: React Context + Hooks
- **Real-time**: WebSocket / Server-Sent Events
- **API**: REST with Next.js API Routes

### Key Libraries
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "typescript": "^5.0.0",
    "date-fns": "^3.0.0",
    "qrcode.react": "^3.0.0"
  }
}
```

---

## 🎨 Design System

### Color Palette

```css
:root {
  /* Primary Colors */
  --primary-500: #6366f1;
  --primary-600: #4f46e5;
  --primary-700: #4338ca;
  
  /* Status Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
  
  /* Neutral Colors (Dark Theme) */
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --bg-tertiary: #334155;
  
  --text-primary: #f1f5f9;
  --text-secondary: #cbd5e1;
  --text-muted: #94a3b8;
  
  /* Traffic Light Status */
  --status-available: #10b981;
  --status-partial: #f59e0b;
  --status-occupied: #ef4444;
  
  /* Glassmorphism */
  --glass-bg: rgba(30, 41, 59, 0.7);
  --glass-border: rgba(148, 163, 184, 0.1);
}
```

### Typography

```css
/* Font Stack */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Font Sizes */
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing System

```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
```

### Border Radius

```css
--radius-sm: 0.375rem;
--radius-md: 0.5rem;
--radius-lg: 0.75rem;
--radius-xl: 1rem;
--radius-full: 9999px;
```

---

## 📦 Module Breakdown

### Module 2: ShareSpace (YOUR MODULE)

You will build 5 major features:

#### 1. **SkillSwap** - Time-Bank Tutoring
**Pages to Create:**
- `/sharespace/skillswap` - Browse skills
- `/sharespace/skillswap/post` - Post teaching/learning needs
- `/sharespace/skillswap/[id]` - Skill details and booking

**Key Components:**
```
ShareSpace/
├── SkillSwap/
│   ├── SkillCard.tsx
│   ├── SkillFilters.tsx
│   ├── MatchingAlgorithm.tsx
│   ├── TimeCredit.tsx
│   └── BookingModal.tsx
```

**Features:**
- Display skills with categories (Academic, Programming, Languages, etc.)
- Filter by subject, availability, rating
- Time credit balance display
- Booking system with calendar integration
- Rating system

---

#### 2. **ResourceLend** - Item Sharing
**Pages:**
- `/sharespace/lend` - Browse items
- `/sharespace/lend/post` - List an item
- `/sharespace/lend/[id]` - Item details

**Key Components:**
```
ShareSpace/
├── ResourceLend/
│   ├── ItemCard.tsx
│   ├── ItemFilters.tsx
│   ├── LendingFlow.tsx
│   ├── ReputationBadge.tsx
│   └── ReturnTracker.tsx
```

**Features:**
- Item categories (Textbooks, Electronics, Sports, etc.)
- Trust/reputation scoring display
- Lending workflow (Request → Approve → Borrow → Return)
- Due date tracking with notifications
- Image upload for items

---

#### 3. **RidePool** - Shared Transportation
**Pages:**
- `/sharespace/rides` - Browse rides
- `/sharespace/rides/post` - Post a ride
- `/sharespace/rides/[id]` - Ride details

**Key Components:**
```
ShareSpace/
├── RidePool/
│   ├── RideCard.tsx
│   ├── RouteMap.tsx (optional - can use text)
│   ├── CostCalculator.tsx
│   ├── RiderList.tsx
│   └── SafetyBadge.tsx
```

**Features:**
- Ride posting with route, date, time
- Passenger matching
- Cost splitting calculator
- Safety indicators (verified users, ratings)
- Join/leave ride functionality

---

#### 4. **GroupBuy** - Bulk Ordering
**Pages:**
- `/sharespace/groupbuy` - Active group buys
- `/sharespace/groupbuy/post` - Start a group buy
- `/sharespace/groupbuy/[id]` - Details and join

**Key Components:**
```
ShareSpace/
├── GroupBuy/
│   ├── GroupBuyCard.tsx
│   ├── ParticipantList.tsx
│   ├── SavingsCalculator.tsx
│   ├── CountdownTimer.tsx
│   └── PaymentTracker.tsx
```

**Features:**
- Time-limited group purchases
- Participant count and savings display
- Payment status tracking
- Automatic close when min participants reached

---

#### 5. **StudyGroup Matching**
**Pages:**
- `/sharespace/studygroups` - Browse/join groups
- `/sharespace/studygroups/create` - Create group
- `/sharespace/studygroups/[id]` - Group details

**Key Components:**
```
ShareSpace/
├── StudyGroups/
│   ├── GroupCard.tsx
│   ├── MatchingForm.tsx
│   ├── ScheduleCoordinator.tsx
│   └── RoomBookingLink.tsx (integrates with CampusFlow)
```

**Features:**
- Matching based on:
  - Course/subject
  - Skill level (beginner/intermediate/advanced)
  - Learning style (visual, discussion-based, etc.)
  - Schedule availability
- Auto-room booking integration
- Group chat preview/link

---

## 🏗️ Component Architecture

### Shared Components (Create These First)

```
src/
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   ├── Tabs.tsx
│   │   ├── Avatar.tsx
│   │   ├── Loading.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── PageHeader.tsx
│   │
│   ├── reputation/
│   │   ├── ReputationScore.tsx
│   │   ├── ReputationBadge.tsx
│   │   └── ReputationHistory.tsx
│   │
│   └── modules/
│       └── ShareSpace/
│           └── (your components here)
```

### Example: Button Component

```tsx
// src/components/common/Button.tsx
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]} ${styles[size]}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? <span className={styles.spinner} /> : children}
    </button>
  );
}
```

```css
/* src/components/common/Button.module.css */
.button {
  font-family: var(--font-primary);
  font-weight: var(--font-medium);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
}

.button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.primary {
  background: var(--primary-500);
  color: white;
}

.secondary {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.sm {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-sm);
}

.md {
  padding: var(--space-3) var(--space-6);
  font-size: var(--text-base);
}
```

---

## 🔌 API Integration

### API Endpoints You'll Need

```typescript
// For SkillSwap
GET    /api/sharespace/skills          // List all skills
POST   /api/sharespace/skills          // Post a skill
GET    /api/sharespace/skills/:id      // Get skill details
POST   /api/sharespace/skills/:id/book // Book a session

// For ResourceLend
GET    /api/sharespace/items           // List items
POST   /api/sharespace/items           // Post item
POST   /api/sharespace/items/:id/request // Request to borrow
PUT    /api/sharespace/items/:id/return  // Mark as returned

// For RidePool
GET    /api/sharespace/rides           // List rides
POST   /api/sharespace/rides           // Create ride
POST   /api/sharespace/rides/:id/join  // Join ride

// Shared endpoints
GET    /api/users/:id                  // Get user profile & reputation
POST   /api/reputation/update          // Update reputation
```

### Example API Call

```typescript
// src/lib/api.ts
export async function fetchSkills(filters?: SkillFilters) {
  const params = new URLSearchParams(filters as any);
  const response = await fetch(`/api/sharespace/skills?${params}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch skills');
  }
  
  return response.json();
}

// Usage in component
import { useEffect, useState } from 'react';
import { fetchSkills } from '@/lib/api';

export function SkillsList() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchSkills()
      .then(setSkills)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  
  if (loading) return <Loading />;
  
  return (
    <div className={styles.grid}>
      {skills.map(skill => (
        <SkillCard key={skill.id} skill={skill} />
      ))}
    </div>
  );
}
```

---

## 🚀 Development Workflow

### 1. Set Up Your Environment

```bash
# Clone the repo
cd CampusFlow

# Checkout frontend branch
git checkout Frontend

# Install dependencies (will be added soon)
npm install

# Run development server
npm run dev
```

### 2. Your Development Process

**Week 1: Foundation**
- [ ] Create shared components (Button, Card, Input, etc.)
- [ ] Set up ShareSpace layout
- [ ] Create navigation between features

**Week 2: SkillSwap & ResourceLend**
- [ ] Build SkillSwap UI
- [ ] Build ResourceLend UI
- [ ] Integrate with backend APIs (will be ready)

**Week 3: RidePool, GroupBuy, StudyGroups**
- [ ] Build remaining features
- [ ] Add micro-animations
- [ ] Polish UI/UX

**Week 4: Integration & Testing**
- [ ] Connect with reputation system
- [ ] Test all user flows
- [ ] Bug fixes and refinement

### 3. Code Quality Standards

**Component Structure:**
```tsx
// 1. Imports
import { useState } from 'react';
import styles from './Component.module.css';

// 2. Types
interface Props {
  // ...
}

// 3. Component
export function Component({ prop1, prop2 }: Props) {
  // 4. State and hooks
  const [state, setState] = useState();
  
  // 5. Event handlers
  function handleClick() {
    // ...
  }
  
  // 6. Render
  return (
    <div className={styles.container}>
      {/* ... */}
    </div>
  );
}
```

**CSS Best Practices:**
- Use CSS Modules for component styles
- Use CSS variables for colors/spacing
- Mobile-first responsive design
- Add hover states and transitions

### 4. Git Workflow

```bash
# Create feature branch from Frontend
git checkout -b feature/skillswap

# Make changes
git add .
git commit -m "feat: add SkillSwap listing page"

# Push to your branch
git push origin feature/skillswap

# When ready, merge back to Frontend
git checkout Frontend
git merge feature/skillswap
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile first approach */
.container {
  padding: var(--space-4);
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: var(--space-6);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: var(--space-8);
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

---

## 🎭 Micro-Animations

Add subtle animations for better UX:

```css
/* Hover lift */
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

/* Fade in */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fadeIn {
  animation: fadeIn 0.3s ease;
}

/* Pulse (for notifications) */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
```

---

## 📚 Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **CSS Modules**: https://github.com/css-modules/css-modules
- **Design Inspiration**: https://dribbble.com, https://ui8.net

---

## 🤝 Communication

**Questions?** Ask in the team chat or create an issue on GitHub.

**Progress Updates:** Push to Frontend branch regularly so we can test integration.

---

## ✅ Checklist Before You Start

- [ ] Read this entire guide
- [ ] Pull latest code from main/Frontend branch
- [ ] Understand the module you're building (ShareSpace)
- [ ] Set up development environment
- [ ] Create your first component (Button or Card)
- [ ] Test that dev server runs

---

**Good luck! Build something amazing! 🚀**
