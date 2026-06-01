# HabitForge — Habit Tracker

A beautiful, production-ready habit tracker web app. Built with Next.js, ready for Vercel.

**Price: ₹199 (one-time)**

---

## 🚀 Deploy to Vercel (1 minute)

### Option 1: Vercel CLI
```bash
npm install -g vercel
cd habit-tracker
npm install
vercel
```

### Option 2: Vercel Dashboard
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Click **Deploy** — done!

---

## 🛠 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
habit-tracker/
├── pages/
│   ├── _app.js          # App wrapper
│   ├── _document.js     # HTML head / fonts
│   ├── index.js         # Landing page (₹199 sales page)
│   └── app.js           # The habit tracker app
├── styles/
│   ├── globals.css      # Global styles, variables, animations
│   ├── Landing.module.css
│   └── App.module.css
├── vercel.json          # Vercel config (bom1 = Mumbai region)
└── package.json
```

---

## ✨ Features

- ✅ **Today view** — check off habits, see weekly calendar strip
- 📊 **Progress stats** — heatmaps, completion rates, streaks
- ⚙️ **Habit manager** — add/delete habits, custom icons, colors, targets
- 🔥 **Streak tracking** — never break the chain
- 💾 **Local storage** — data persists across sessions, no backend needed
- 📱 **Fully responsive** — works on mobile, tablet, desktop
- 🎨 **Beautiful design** — Playfair Display + DM Sans, warm cream palette
- ⚡ **Fast** — Next.js static + client rendering

---

## 💰 Selling on Vercel Marketplace

To list this template for ₹199:
1. Go to [vercel.com/templates](https://vercel.com/templates)
2. Click "Submit a template"
3. Connect your GitHub repo
4. Set price to ₹199 (INR)
5. Add screenshots of the landing page and app

---

## 🔧 Customization

- Edit colors in `styles/globals.css` (CSS variables at `:root`)  
- Change default habits in `pages/app.js` → `DEFAULT_HABITS`
- Update pricing/copy in `pages/index.js`
- Add payment integration (Razorpay, Stripe) to the buy button

---

Built with ❤️ in India
