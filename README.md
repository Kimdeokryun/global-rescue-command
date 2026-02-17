# Global Rescue Command (GRC)

A hybrid SaaS application combining a disaster response strategy game with a real-time survival utility.

## Prerequisites

- Node.js (v18+)
- Firebase CLI (`npm install -g firebase-tools`)
- A Firebase Project with Firestore, Auth, and Functions enabled.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    cd functions && npm install
    cd ..
    ```

2.  **Environment Variables**
    Ensure `.env` in the root directory contains:
    ```env
    VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
    # Firebase config is in src/lib/firebase.js
    ```
    
    Ensure `functions/.env` contains:
    ```env
    PAYPAL_CLIENT_ID=your_paypal_client_id
    PAYPAL_CLIENT_SECRET=your_paypal_secret
    PAYPAL_WEBHOOK_ID=your_webhook_id
    PAYPAL_MODE=SANDBOX
    ```

## Running Locally (Frontend)

To start the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Backend (Cloud Functions)

The backend handles scheduled tasks (USGS data fetching) and PayPal webhooks.

### Option 1: Deploy to Firebase (Recommended)
```bash
firebase login
firebase deploy --only functions
```

### Option 2: Local Emulators
If configured:
```bash
firebase emulators:start
```

## Deployment (Vercel)

The frontend is configured for deployment on Vercel.
1.  Push code to GitHub.
2.  Import project into Vercel.
3.  Add Environment Variables in Vercel Dashboard.
4.  Deploy.

## Admin Access
Navigate to `/admin` to view the dashboard (requires Firestore admin permissions).
