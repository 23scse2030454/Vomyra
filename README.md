# Vomyra Callback Review Queue

A lightweight callback review queue connecting mock Google Sheets rows to a simulated Vomyra Initiate Call API (`POST /calls/create`).

## Features
- **Single Call Guarantee (Idempotency):** Replaying an already approved and synced row skips duplicate Vomyra calls.
- **Safe Retry Logic:** If updating Google Sheets fails after a call is initiated, retrying syncs the saved `callId` without redialing.
- **Local Fixtures Only:** Uses fictional customer rows and mock REST adapters with zero external dependencies.

## How to Run
1. Navigate to the backend folder and install dependencies:
   ```bash
   cd BACKEND
   npm install
   npm start
   ```
2. Open `http://localhost:3000` in your browser.
