# ShareSpace Module - Frontend Implementation Plan

**For the Frontend Developer** | Priority: Module 2

---

## 🎯 Your Mission

Build the **ShareSpace** module - peer-to-peer coordination features for the campus community.

You'll create 5 major features:
1. **SkillSwap** - Time-bank tutoring system
2. **ResourceLend** - Item sharing platform
3. **RidePool** - Transportation pooling
4. **GroupBuy** - Bulk ordering system
5. **StudyGroup Matching** - Smart study group formation

---

## 📋 Prerequisites

### Setup Steps
```bash
# 1. Clone and navigate to project
cd CampusFlow

# 2. Checkout Frontend branch
git checkout Frontend

# 3. Install dependencies (if not already done)
npm install

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

### Files You Need to Know
- **Design System**: `src/styles/globals.css` - All colors, spacing, typography
- **Components**: `src/components/common/` - Button, Card, Badge, Input, Modal, etc.
- **API Client**: `src/lib/api.ts` - Already has ShareSpace API functions ready
- **Types**: `src/types/index.ts` - TypeScript types for all data

---

## 🚀 Implementation Steps

### Step 1: Create ShareSpace Layout (30 minutes)

**Create**: `src/app/sharespace/layout.tsx`

```tsx
export default function ShareSpaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sharespace-layout">
      <nav className="sharespace-nav">
        {/* Navigation tabs for 5 features */}
      </nav>
      {children}
    </div>
  );
}
```

**Create**: `src/app/sharespace/page.tsx` - Landing page showing all 5 features

---

### Step 2: Build SkillSwap (2-3 hours)

#### 2.1 Create Pages
- `src/app/sharespace/skillswap/page.tsx` - Browse skills
- `src/app/sharespace/skillswap/post/page.tsx` - Post a skill
- `src/app/sharespace/skillswap/[id]/page.tsx` - Skill details

#### 2.2 Create Components
**Create**: `src/components/modules/ShareSpace/SkillSwap/`
- `SkillCard.tsx` - Display a skill listing
- `SkillFilters.tsx` - Filter by category, type, level
- `BookingModal.tsx` - Book a tutoring session
- `TimeCreditDisplay.tsx` - Show user's credit balance

#### 2.3 Key Features to Implement
```tsx
// Example SkillCard component structure
export function SkillCard({ skill }) {
  return (
    <Card variant="glass" hoverable>
      <h3>{skill.title}</h3>
      <Badge>{skill.category}</Badge>
      <Badge>{skill.type === 'teach' ? '👨‍🏫 Teaching' : '📚 Learning'}</Badge>
      <div>Level: {skill.level}</div>
      <div>⭐ {skill.rating} rating</div>
      <div>💰 {skill.credits} credits</div>
      <Button>Book Session</Button>
    </Card>
  );
}
```

#### 2.4 API Integration
```tsx
'use client';
import { useEffect, useState } from 'react';
import { shareSpaceApi } from '@/lib/api';

export default function SkillSwapPage() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    shareSpaceApi.getSkills()
      .then(response => {
        if (response.success) {
          setSkills(response.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  // Render skills...
}
```

---

### Step 3: Build ResourceLend (2-3 hours)

#### 3.1 Create Pages
- `src/app/sharespace/lend/page.tsx` - Browse items
- `src/app/sharespace/lend/post/page.tsx` - List an item
- `src/app/sharespace/lend/[id]/page.tsx` - Item details

#### 3.2 Create Components
**Create**: `src/components/modules/ShareSpace/ResourceLend/`
- `ItemCard.tsx` - Display an item
- `ItemFilters.tsx` - Filter by category, condition
- `LendingRequestModal.tsx` - Request to borrow
- `ReputationBadge.tsx` - Show user reputation

#### 3.3 Key Features
- Item categories: Textbooks, Electronics, Sports, Daily Life
- Condition indicators: New, Good, Fair, Poor
- Trust/reputation system integration
- Due date tracking

---

### Step 4: Build RidePool (2 hours)

#### 4.1 Create Pages
- `src/app/sharespace/rides/page.tsx` - Browse rides
- `src/app/sharespace/rides/post/page.tsx` - Post a ride
- `src/app/sharespace/rides/[id]/page.tsx` - Ride details

#### 4.2 Create Components
**Create**: `src/components/modules/ShareSpace/RidePool/`
- `RideCard.tsx` - Display a ride
- `CostCalculator.tsx` - Show cost splitting
- `PassengerList.tsx` - List of riders
- `SafetyBadge.tsx` - Safety indicators

#### 4.3 Key Features
```tsx
export function RideCard({ ride }) {
  const costPerPerson = ride.cost / (ride.passengers.length + 1);
  
  return (
    <Card>
      <h3>{ride.from} → {ride.to}</h3>
      <p>🕐 {ride.departureTime}</p>
      <p>💺 {ride.availableSeats} seats left</p>
      <p>💵 ₹{costPerPerson} per person</p>
      <Badge variant="success">Verified Driver</Badge>
    </Card>
  );
}
```

---

### Step 5: Build GroupBuy (1.5 hours)

#### 5.1 Create Pages
- `src/app/sharespace/groupbuy/page.tsx` - Active group buys
- `src/app/sharespace/groupbuy/post/page.tsx` - Start a group buy

#### 5.2 Create Components
**Create**: `src/components/modules/ShareSpace/GroupBuy/`
- `GroupBuyCard.tsx` - Display a group buy
- `ParticipantList.tsx` - Show who joined
- `SavingsCalculator.tsx` - Show cost savings
- `CountdownTimer.tsx` - Time remaining to join

---

### Step 6: Build StudyGroup Matching (2 hours)

#### 6.1 Create Pages
- `src/app/sharespace/studygroups/page.tsx` - Browse/join groups
- `src/app/sharespace/studygroups/create/page.tsx` - Create group

#### 6.2 Create Components
**Create**: `src/components/modules/ShareSpace/StudyGroups/`
- `GroupCard.tsx` - Display a study group
- `MatchingForm.tsx` - Preferences form
- `ScheduleCoordinator.tsx` - Find common times

#### 6.3 Integration with CampusFlow
```tsx
// Auto-book room when group is formed
import { campusFlowApi } from '@/lib/api';

async function createStudyGroup(groupData) {
  // 1. Create the group
  const group = await taskStreamApi.createProject(groupData);
  
  // 2. Find available room
  const rooms = await campusFlowApi.getResources({ category: 'Study Spaces' });
  const availableRoom = rooms.data?.find(r => r.status === 'available');
  
  // 3. Auto-reserve room
  if (availableRoom) {
    await campusFlowApi.createReservation({
      resourceId: availableRoom.id,
      startTime: groupData.meetingTime,
      endTime: groupData.endTime,
    });
  }
}
```

---

## 🎨 Design Guidelines

### Use Existing Components
```tsx
import { Button, Card, Badge, Input, Modal } from '@/components/common/...';
```

### Follow Color Scheme
- **SkillSwap**: Indigo (`var(--primary-500)`)
- **ResourceLend**: Emerald (`var(--success)`)
- **RidePool**: Amber (`var(--warning)`)
- **GroupBuy**: Blue (`var(--info)`)
- **StudyGroups**: Purple

### Responsive Grid Layout
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-6);
}
```

---

## 📝 Code Templates

### Page Template
```tsx
'use client';

import { useState, useEffect } from 'react';
import { shareSpaceApi } from '@/lib/api';
import { Button, Card, Loading } from '@/components/common/...';
import styles from './page.module.css';

export default function YourPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    shareSpaceApi.getItems({ category: filter })
      .then(res => res.success && setData(res.data))
      .finally(() => setLoading(false));
  }, [filter]);

  if (loading) return <Loading text="Loading..." />;

  return (
    <main className={styles.main}>
      <div className="container">
        <header className={styles.header}>
          <h1>Your Feature</h1>
        </header>
        
        {/* Filters */}
        {/* Grid of cards */}
      </div>
    </main>
  );
}
```

### Component Template
```tsx
import styles from './Component.module.css';

interface Props {
  // Your props
}

export function Component({ ...props }: Props) {
  return (
    <div className={styles.container}>
      {/* Your JSX */}
    </div>
  );
}
```

---

## ✅ Testing Checklist

For each feature, test:
- [ ] Browse/list view works
- [ ] Filters work correctly
- [ ] Create/post form works
- [ ] Detail page shows correct info
- [ ] API calls succeed
- [ ] Loading states display
- [ ] Empty states show when no data
- [ ] Responsive on mobile
- [ ] Hover effects work
- [ ] Navigation between pages works

---

## 🤖 Using Antigravity

You have access to Antigravity AI to help you! Here's how to use it:

### Example Prompts
```
"Create the SkillSwap browse page with filtering"
"Build the ItemCard component for ResourceLend"
"Add API integration to fetch rides from the backend"
"Style the RidePool page with glassmorphism cards"
"Create a modal for requesting to borrow an item"
```

### Tips
- Ask for one component at a time
- Reference existing components: "Use the Button and Card components like in CampusFlow"
- Be specific about styling: "Use the design system variables from globals.css"
- Request tests: "Add error handling and loading states"

---

## 📦 File Structure You'll Create

```
src/
├── app/
│   └── sharespace/
│       ├── layout.tsx
│       ├── page.tsx
│       ├── skillswap/
│       │   ├── page.tsx
│       │   ├── post/page.tsx
│       │   └── [id]/page.tsx
│       ├── lend/
│       │   ├── page.tsx
│       │   ├── post/page.tsx
│       │   └── [id]/page.tsx
│       ├── rides/
│       │   ├── page.tsx
│       │   ├── post/page.tsx
│       │   └── [id]/page.tsx
│       ├── groupbuy/
│       │   ├── page.tsx
│       │   └── post/page.tsx
│       └── studygroups/
│           ├── page.tsx
│           └── create/page.tsx
│
└── components/
    └── modules/
        └── ShareSpace/
            ├── SkillSwap/
            │   ├── SkillCard.tsx
            │   ├── SkillFilters.tsx
            │   └── BookingModal.tsx
            ├── ResourceLend/
            │   ├── ItemCard.tsx
            │   └── LendingRequestModal.tsx
            ├── RidePool/
            │   ├── RideCard.tsx
            │   └── CostCalculator.tsx
            ├── GroupBuy/
            │   └── GroupBuyCard.tsx
            └── StudyGroups/
                └── GroupCard.tsx
```

---

## 🎯 Estimated Timeline

- **SkillSwap**: 3 hours
- **ResourceLend**: 3 hours
- **RidePool**: 2 hours
- **GroupBuy**: 1.5 hours
- **StudyGroups**: 2 hours
- **Testing & Polish**: 1.5 hours

**Total**: ~13 hours (1.5-2 days)

---

## 🚀 Getting Started NOW

1. **Pull latest code**: `git pull origin Frontend`
2. **Start with SkillSwap**: Begin with `src/app/sharespace/skillswap/page.tsx`
3. **Use Antigravity**: "Create the ShareSpace navigation layout"
4. **Commit frequently**: `git commit -m "feat: add SkillSwap listing page"`
5. **Push your work**: `git push origin Frontend`

---

## 📞 Questions?

If stuck:
1. Check `FRONTEND_GUIDE.md` for component examples
2. Look at `src/app/campusflow/page.tsx` for reference
3. Use Antigravity to help: "How do I implement X?"
4. Check types in `src/types/index.ts`

---

**You've got this! Start building! 🚀**
