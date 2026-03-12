# 🛺 Ola Bookings Analytics Dashboard

A final year group project — a fully responsive website that embeds an interactive **Power BI dashboard** analysing Ola cab booking data.

![Project Banner](https://img.shields.io/badge/Final%20Year%20Project-Power%20BI%20%2B%20GitHub%20Pages-00c853?style=for-the-badge)

---

## 📊 Dashboard Pages

| Page | Content |
|------|---------|
| **Overall** | Total bookings, booking value, date-wise ride volume, booking status breakdown |
| **Vehicle Type** | KPI cards comparing Mini, Micro, Prime, Auto and other vehicle segments |
| **Revenue** | Revenue by payment method, date-wise distance, top 6 customers |
| **Cancellation** | Cancellation rate, driver vs customer cancellations, succeeded bookings |
| **Ratings** | Driver & customer rating distributions across vehicle types |

---

## 🚀 Setup Instructions

### Step 1 — Publish the Power BI Report

1. Open `Ola_bookings.pbix` in **Power BI Desktop**
2. Sign in to your Power BI account
3. Click **Home → Publish** and choose a workspace
4. Wait for it to upload to [app.powerbi.com](https://app.powerbi.com)

### Step 2 — Get the Embed URL

1. Go to [app.powerbi.com](https://app.powerbi.com) and open your published report
2. Click **File → Embed report → Website or portal**
3. Copy the **iframe `src`** URL from the embed code
   - It looks like: `https://app.powerbi.com/reportEmbed?reportId=...&autoAuth=true&ctid=...`

### Step 3 — Add the URL to the Website

1. Open `index.html`
2. Find line ~103:
   ```html
   src="YOUR_POWERBI_EMBED_URL_HERE"
   ```
3. Replace `YOUR_POWERBI_EMBED_URL_HERE` with your actual embed URL

### Step 4 — Deploy to GitHub Pages

1. Create a new GitHub repository (e.g., `ola-analytics-dashboard`)
2. Upload all project files:
   ```
   index.html
   style.css
   script.js
   README.md
   ```
3. Go to **Settings → Pages**
4. Set source to **Deploy from branch → main → / (root)**
5. Your site will be live at: `https://YOUR-USERNAME.github.io/ola-analytics-dashboard/`

---

## 📁 File Structure

```
ola-analytics-dashboard/
├── index.html       ← Main website file
├── style.css        ← All styles
├── script.js        ← Tab switching & embed logic
└── README.md        ← This file
```

---

## 🛠️ Tech Stack

- **Power BI** — Interactive data visualisations
- **HTML / CSS / JavaScript** — Website frontend
- **GitHub Pages** — Free static hosting

---

## 📝 Notes

- The Power BI embed requires the report to be **published to Power BI Service** (free account works)
- For `autoAuth=true` to work, viewers may need to be logged into a Power BI account
- If your college has a **Microsoft 365 / Azure AD tenant**, use your college credentials for a seamless embed experience

---

*Built as a Final Year Group Project*
