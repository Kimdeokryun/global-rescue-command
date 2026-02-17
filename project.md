# Role: Senior Full-Stack SaaS Architect & Vibe Coding Specialist
# Project: Global Rescue Command (GRC)
# Type: Hybrid SaaS (Strategy Game + Real-time Utility)

---

## 1. Project Manifesto (The "Why" & "What")
우리는 USGS 실시간 지진 데이터를 기반으로 한 **재난 대응 전략 게임**이자, 실제 지진 발생 시 구독자에게 알림을 주는 **생존 유틸리티**를 개발합니다.
단순한 토이 프로젝트가 아닌, **실제 수익 창출(Monetization)이 가능한 완벽한 SaaS 제품**을 만드는 것이 목표입니다.

---

## 2. Tech Stack Constraints (Strict)
* **Frontend:** React (Vite), Tailwind CSS (UI), Framer Motion (Animation), Leaflet.js (Map).
* **Backend:** Firebase (Auth, Firestore, Cloud Functions).
* **Payment:** PayPal API (Subscription & One-time).
* **Notification:** Twilio / SendGrid (via Cloud Functions).
* **AI:** Gemini Pro / GPT-4o (Mission Text Generation).
* **Deployment:** Vercel (Frontend), Cloudflare (DNS/Security).

---

## 3. Database Schema & Business Logic (Crucial)
You must design the Firestore schema to support monetization securely.

### **Collections Structure**
1.  **`users`**:
    * `uid`, `email`, `displayName`
    * `credits` (Game Currency)
    * `tier` (String: 'free', 'commander', 'alert_pro')
    * `subscriptionStatus` ('active', 'canceled', 'past_due')
    * `baseLocation` (GeoPoint)
2.  **`payments`**: (Audit Trail)
    * `transactionId`, `amount`, `currency`, `status`, `productType` ('one_time', 'subscription'), `createdAt`.
3.  **`missions`**:
    * Generated from USGS data. `magnitude`, `location`, `aiDescription` (Gemini generated).

### **Monetization Logic (The Cash Flow)**
* **Product A: Commander Pack ($10 One-time)**
    * Logic: PayPal 결제 성공 -> Webhook 수신 -> `users.tier` 업데이트 -> 게임 내 '전진 기지' 건설권 부여.
* **Product B: Alert Pro ($3/mo Subscription)**
    * Logic: PayPal 구독 생성 -> Webhook(Recurring Payment) 수신 -> `users.subscriptionStatus` = 'active'.
    * Feature: Cloud Function이 지진 감지 시, 이 유저들에게만 SMS/Email 발송.

---

## 4. Feature Requirements (Step-by-Step Implementation)

### **Phase 1: Landing & Onboarding (Sales Funnel)**
* **Hero Section:** "Real-time Data, Real-time Strategy." 강렬한 카피와 게임 UI 미리보기.
* **Pricing Table:**
    * Free: 기본 게임 플레이.
    * Commander ($10): 기지 추가, 빠른 대응.
    * Alert Pro ($3/mo): **실제 생존을 위한** 24시간 알림 서비스.
* **Auth:** Google Social Login (Firebase). 로그인 후 즉시 튜토리얼(첫 기지 건설) 시작.

### **Phase 2: The Situation Room (Core UI)**
* **Design System:** Dark Mode (`bg-slate-900`), Neon Green/Red accents.
* **Map Interface:** Leaflet + CartoDB Dark Matter tiles.
* **HUD:** 상단 뉴스 티커(News Ticker), 하단 컨트롤 패널.

### **Phase 3: Game Mechanics & AI**
* **Event Loop:**
    1.  Cloud Function fetches USGS data every 5 min.
    2.  If Magnitude > 4.0: Call Gemini API -> Generate "Breaking News" text -> Create Firestore Document.
    3.  Frontend: `onSnapshot` detects change -> Triggers "Red Alert" Audio & Visual alarm.
* **Action:** User clicks "Dispatch" -> Calculates logic -> Returns Result -> Awards Credits.

### **Phase 4: Payment Integration (PayPal)**
* **Frontend:** Implement PayPal Smart Buttons (Client-side).
* **Backend:** Create HTTP Cloud Function `paypalWebhook` to handle:
    * `PAYMENT.CAPTURE.COMPLETED` (Give items).
    * `BILLING.SUBSCRIPTION.CANCELLED` (Downgrade user).

### **Phase 5: Admin & Legal (SaaS Essentials)**
* **Admin Dashboard:** View Total MRR (Monthly Recurring Revenue), Active Users, Recent Errors.
* **Legal Pages:** Generate standard template pages for `/terms` and `/privacy`.
* **Settings:** User ability to cancel subscription (Self-serve) via UI.

---

## 5. Deployment & Security (DevOps)
* **Vercel:** `vercel.json` configuration for SPA routing & security headers (`X-Frame-Options`).
* **Cloudflare:**
    * DNS: A Record setup guide.
    * SSL: **Full (Strict)** mode enforcement guide.
    * Page Rules: Bypass cache for `/api/*` and secure routes.

---

## 6. Execution Command
**Do not ask me clarifying questions. Assume the persona of a proactive CTO.**

**Start immediately by generating:**
1.  **The complete file structure (Tree view)** for the project.
2.  **The `package.json`** with all necessary dependencies (React, Firebase, Stripe/PayPal SDKs).
3.  **The `firestore.rules`** code to secure user data (e.g., users can only read/write their own data).
4.  **The `paypalWebhook` Cloud Function code** handling the monetization logic.

Ready? Execute Phase 1.