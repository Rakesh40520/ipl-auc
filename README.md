# Rahul N | Academic Topper Concept Mentorship & Booking Platform

> **1-on-1 personalized concept explanations, doubt clearing, and exam preparation with Department Topper Rahul N (CGPA 9.94 / 10.0).**

---

## 🌟 Concept & Overview
College textbooks, professor slides, and syllabus documents often make simple engineering concepts confusing. **ConceptWithRahul** is a student peer-mentorship platform where engineering and computer science students can book private 1-on-1 concept explanation sessions with college topper Rahul N.

Students select their subject, describe their stubborn doubt or chapter, pick a live time slot, and pay a transparent, pocket-friendly peer rate (starting at ₹199). In return, they get intuitive first-principles mental models, past-year problem walk-throughs, custom handwritten notes, and instant Google Meet + Calendar invites.

---

## 🚀 Key Features

### 1. 🎓 Comprehensive Subject Directory
- **Data Structures & Algorithms**: Dynamic Programming, Graph Traversals, Segment Trees, Backtracking.
- **Operating Systems**: Virtual Memory & Paging, Semaphores & Mutex, Deadlocks (Banker's Algorithm), CPU Scheduling.
- **Computer Networks**: Subnetting & CIDR calculations, TCP 3-Way Handshake, Flow/Congestion Control, Routing.
- **DBMS & SQL**: Normalization (1NF–BCNF), ACID guarantees, Indexing, Transactions.
- **Discrete & Engineering Mathematics**: Recurrence Relations, Propositional Logic, Combinatorics, Linear Algebra.
- **System Design & Web Tech**: Load Balancing, Caching, WebSockets, Scaling.

### 2. 💡 Interactive "ELI5" (Explain Like I'm 5) Concept Player
- Test-drive Rahul’s signature teaching style before booking.
- Explore real-life analogies (e.g. *The 5-Car Valet Parking Token for Semaphores* vs *The Library Desk for Virtual Memory*).
- Includes examiner trap alerts and marking insights.

### 3. 💳 5-Step Interactive Booking & Payment Flow
- **Step 1**: Choose subject, session tier, and describe your concept doubt.
- **Step 2**: Interactive date selector (Today, Tomorrow, +5 upcoming days) and live time slots (Morning, Afternoon, Evening).
- **Step 3**: Student details (Name, College, Email, WhatsApp for instant link alerts).
- **Step 4**: Instant payment checkout simulation (UPI QR code, GPay, PhonePe, Cards) with coupon code system (`TOPPER10` or `SEMESTER50`).
- **Step 5**: Instant confirmation receipt with Google Meet room link, `.ics` calendar file download, and one-click "Add to Google Calendar".

### 4. 📅 Student "My Bookings" Dashboard
- View all past and upcoming booked sessions.
- Copy or launch Google Meet links with one click.
- Sync sessions to Google Calendar or download `.ics` calendar files.
- Reschedule or cancel sessions.

### 5. 🛡️ Rahul's Topper Control Hub (Host Admin View)
- Live financial analytics (Total revenue, hours mentored, student count).
- Queue of incoming student appointments with specific doubt notes and WhatsApp quick-contact.
- Mark sessions completed and manage slot availability.

### 6. 📚 Free Topper Vault
- Free downloadable handwritten revision cheat sheets (DSA Patterns, OS Formula Matrix, Computer Networks Protocol Map).

---

## 🛠️ Tech Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Build Tool**: Vite 6
- **Server**: Node.js HTTP Production Server with SPA fallback routing
- **Sound**: Web Audio API pure synthetic sound synthesis (zero external mp3 assets)
- **State & Persistence**: LocalStorage sync with pre-seeded mock sessions

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Build for production
npm run build

# 4. Start production server (serves dist on port 3000)
npm start
```

---

## 🌐 Deployment
This application is configured for deployment on **Render**, **Railway**, or **Vercel** via `server.js` and `render.yaml`.
