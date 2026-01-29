# 🏫 CampusHub

**Your Campus, Simplified** - One platform to find resources, connect with peers, collaborate on projects, and automate repetitive tasks.

---

## 📊 The Problem

Campus life wastes **10-15 hours per student per week** through three major inefficiencies:

1. **Information Black Holes** 🕳️ - Walk to the library only to find it's full
2. **Invisible Resources** 👻 - Your classmate is great at calculus, but you don't know
3. **Repetitive Manual Work** 🔁 - Fill the same form 20 times, chase approvals for days

---

## 💡 Our Solution

**CampusHub** integrates everything into four powerful modules:

### 🏢 CampusFlow
Real-time campus resource availability
- 🟢 Available / 🟡 Partially Full / 🔴 Occupied
- Study spaces, equipment, facilities tracking
- Smart reservations with QR code check-in
- Predictive intelligence for availability patterns

### 🤝 ShareSpace
Peer-to-peer resource coordination
- **SkillSwap**: Time-bank tutoring (1 hr taught = 1 hr learned)
- **ResourceLend**: Share textbooks, equipment, tools
- **RidePool**: Split transportation costs
- **GroupBuy**: Bulk ordering for savings
- **StudyGroups**: Smart matching based on skill level and schedule

### ✅ TaskStream
Transparent project collaboration
- Visual Kanban boards
- Dependency tracking
- Automatic contribution analytics
- No more "who did what" disputes

### ⚡ AutoFlow
Workflow automation without coding
- Visual rule builder (if-this-then-that)
- Form auto-fill
- Approval chain automation
- Smart status tracking

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/JithuMon10/CampusFlow.git
cd CampusFlow

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

---

## 📁 Project Structure

```
CampusFlow/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (modules)/
│   │   │   ├── campusflow/    # Module 1: Resource tracking
│   │   │   ├── sharespace/    # Module 2: Peer coordination
│   │   │   ├── taskstream/    # Module 3: Project collaboration
│   │   │   └── autoflow/      # Module 4: Automation
│   │   └── api/               # API routes
│   ├── components/            # Reusable components
│   │   ├── common/           # Buttons, Cards, etc.
│   │   ├── layout/           # Navbar, Sidebar, etc.
│   │   └── modules/          # Module-specific components
│   ├── lib/                  # Utilities and helpers
│   ├── styles/               # Global styles and themes
│   └── types/                # TypeScript types
├── public/                   # Static assets
├── FRONTEND_GUIDE.md        # Frontend development guide
└── README.md                # This file
```

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: CSS Modules + CSS Variables
- **Database**: PostgreSQL / Supabase
- **Real-time**: WebSocket / SSE
- **Authentication**: NextAuth.js

---

## 👥 Development Team

**Module Assignment:**
- **Module 1 (CampusFlow)**: Backend team
- **Module 2 (ShareSpace)**: Frontend team
- **Module 3 (TaskStream)**: TBD
- **Module 4 (AutoFlow)**: TBD

**Branches:**
- `main` - Production-ready code
- `Frontend` - Frontend development
- `Backend` - Backend development

---

## 📖 Documentation

- [Frontend Development Guide](./FRONTEND_GUIDE.md) - For frontend developers
- [API Documentation](./docs/API.md) - API endpoints and usage (coming soon)
- [Design System](./docs/DESIGN_SYSTEM.md) - Colors, typography, components (coming soon)

---

## 🎯 Development Roadmap

### Phase 1: Foundation ✅
- [x] Project setup
- [x] Design system
- [ ] Authentication
- [ ] Database schema

### Phase 2: Module 1 - CampusFlow 🚧
- [ ] Resource dashboard
- [ ] Reservation system
- [ ] QR code integration
- [ ] Real-time updates

### Phase 3: Module 2 - ShareSpace
- [ ] SkillSwap
- [ ] ResourceLend
- [ ] RidePool
- [ ] StudyGroup matching

### Phase 4: Module 3 - TaskStream
- [ ] Project boards
- [ ] Task management
- [ ] Contribution tracking

### Phase 5: Module 4 - AutoFlow
- [ ] Rule builder
- [ ] Workflow templates
- [ ] Approval automation

---

## 🤝 Contributing

1. Create a feature branch from your development branch
2. Make changes
3. Write clear commit messages
4. Push and create a pull request

```bash
git checkout Frontend  # or Backend
git checkout -b feature/your-feature-name
# Make changes
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

---

## 📊 Impact

**Expected Results:**
- ⏱️ Save **10-15 hours per student per week**
- 📈 Improve resource utilization by **40%**
- 🤝 Enable seamless peer coordination
- ⚡ Reduce approval times from **days to seconds**

---

## 📧 Contact

- **Project Lead**: [Your Name]
- **Repository**: [https://github.com/JithuMon10/CampusFlow](https://github.com/JithuMon10/CampusFlow)

---

## 📄 License

[Add your license here]

---

**Built with ❤️ for campus communities**
