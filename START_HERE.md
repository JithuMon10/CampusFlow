# Quick Start for Frontend Developer

## Setup (5 minutes)
```bash
cd CampusFlow
git checkout Frontend
git pull origin Frontend
npm install
npm run dev
```

Open: http://localhost:3000

## Your Task: Build ShareSpace Module

Read: `SHARESPACE_IMPLEMENTATION_PLAN.md` for complete instructions.

### 5 Features to Build:
1. **SkillSwap** - Tutoring exchange
2. **ResourceLend** - Item sharing
3. **RidePool** - Shared transportation
4. **GroupBuy** - Bulk ordering
5. **StudyGroups** - Smart matching

### Start Here:
1. Create `src/app/sharespace/layout.tsx`
2. Create `src/app/sharespace/page.tsx`
3. Then build SkillSwap first

### Use Antigravity AI:
- "Create the SkillSwap browse page"
- "Build ItemCard component for ResourceLend"
- "Add filters to RidePool page"

### Reference Files:
- **Components**: `src/components/common/`
- **Styles**: `src/styles/globals.css`
- **API**: `src/lib/api.ts`
- **Example**: `src/app/campusflow/page.tsx`

## Commit Often:
```bash
git add .
git commit -m "feat: add SkillSwap feature"
git push origin Frontend
```

**Read full plan**: `SHARESPACE_IMPLEMENTATION_PLAN.md`
