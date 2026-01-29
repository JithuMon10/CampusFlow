# CampusHub Database Schema

## Overview
This document outlines the database schema for CampusHub. We recommend using **PostgreSQL** with **Supabase** for easy setup and real-time capabilities.

---

## Users Table

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'student',
  reputation INTEGER DEFAULT 100,
  avatar_url TEXT,
  phone VARCHAR(20),
  department VARCHAR(100),
  year INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_reputation ON users(reputation DESC);
```

---

## CampusFlow Tables

### Resources
```sql
CREATE TABLE resources (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'available',
  available INTEGER NOT NULL,
  total INTEGER NOT NULL,
  location VARCHAR(255),
  description TEXT,
  qr_code VARCHAR(255) UNIQUE,
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_resources_category ON resources(category);
CREATE INDEX idx_resources_status ON resources(status);
```

### Reservations
```sql
CREATE TABLE reservations (
  id SERIAL PRIMARY KEY,
  resource_id INTEGER REFERENCES resources(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  estimated_arrival INTEGER, -- minutes
  checked_in BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reservations_user ON reservations(user_id);
CREATE INDEX idx_reservations_resource ON reservations(resource_id);
CREATE INDEX idx_reservations_status ON reservations(status);
```

---

## ShareSpace Tables

### Skills
```sql
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'teach' or 'learn'
  level VARCHAR(50) NOT NULL,
  credits INTEGER DEFAULT 0,
  rating DECIMAL(3,2) DEFAULT 0.00,
  status VARCHAR(50) DEFAULT 'active',
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_skills_user ON skills(user_id);
CREATE INDEX idx_skills_category ON skills(category);
CREATE INDEX idx_skills_type ON skills(type);
```

### Items
```sql
CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  images JSONB,
  status VARCHAR(50) DEFAULT 'available',
  condition VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_items_owner ON items(owner_id);
CREATE INDEX idx_items_category ON items(category);
CREATE INDEX idx_items_status ON items(status);
```

### Lending Requests
```sql
CREATE TABLE lending_requests (
  id SERIAL PRIMARY KEY,
  item_id INTEGER REFERENCES items(id) ON DELETE CASCADE,
  borrower_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_lending_borrower ON lending_requests(borrower_id);
CREATE INDEX idx_lending_item ON lending_requests(item_id);
```

### Rides
```sql
CREATE TABLE rides (
  id SERIAL PRIMARY KEY,
  driver_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  from_location VARCHAR(255) NOT NULL,
  to_location VARCHAR(255) NOT NULL,
  departure_time TIMESTAMP NOT NULL,
  available_seats INTEGER NOT NULL,
  cost DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'open',
  passengers JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_rides_driver ON rides(driver_id);
CREATE INDEX idx_rides_departure ON rides(departure_time);
CREATE INDEX idx_rides_status ON rides(status);
```

---

## TaskStream Tables

### Projects
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  members JSONB DEFAULT '[]',
  status VARCHAR(50) DEFAULT 'active',
  deadline TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_projects_owner ON projects(owner_id);
CREATE INDEX idx_projects_status ON projects(status);
```

### Tasks
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  assignee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'todo',
  difficulty VARCHAR(50) NOT NULL,
  dependencies JSONB DEFAULT '[]',
  due_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
```

---

## AutoFlow Tables

### Workflows
```sql
CREATE TABLE workflows (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_by INTEGER REFERENCES users(id) ON DELETE CASCADE,
  trigger JSONB NOT NULL,
  conditions JSONB DEFAULT '[]',
  actions JSONB NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_workflows_creator ON workflows(created_by);
CREATE INDEX idx_workflows_status ON workflows(status);
```

---

## Reputation System

### Reputation History
```sql
CREATE TABLE reputation_history (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  action VARCHAR(255) NOT NULL,
  points INTEGER NOT NULL,
  module VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reputation_user ON reputation_history(user_id);
CREATE INDEX idx_reputation_module ON reputation_history(module);
```

---

## Setup Instructions

### Using Supabase (Recommended)

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy the SQL schema above into the Supabase SQL Editor
3. Run the migrations
4. Add your Supabase URL and anon key to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Using Local PostgreSQL

1. Install PostgreSQL
2. Create a database: `createdb campushub`
3. Run migrations: `psql campushub < schema.sql`
4. Add connection string to `.env.local`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/campushub
```

---

## Notes

- All timestamps are in UTC
- JSONB fields are used for flexible arrays (members, passengers, dependencies, etc.)
- Indexes are added for commonly queried fields
- Foreign keys use CASCADE or SET NULL appropriately
