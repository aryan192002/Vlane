# V-LANE — Pre-Launch Website

Premium commercial space registration site for V-LANE, Vasant Vihar, New Delhi.

## Tech Stack

- **React + Vite** — frontend
- **Tailwind CSS** — styling
- **Framer Motion** — animations
- **Supabase** — backend (leads database)
- **Vercel** — recommended hosting (free)

---

## Setup in 5 Steps

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/vlane.git
cd vlane
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose a region close to India, e.g. `ap-south-1`)
3. Wait ~2 minutes for it to provision

### 3. Run the database migration

1. In your Supabase dashboard, go to **SQL Editor → New Query**
2. Copy-paste the entire contents of `supabase_migration.sql`
3. Click **Run**

This creates the `leads` table with the correct schema and security policies.

### 4. Add your environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your Supabase credentials:
- **VITE_SUPABASE_URL**: Found in Supabase → Settings → API → Project URL
- **VITE_SUPABASE_ANON_KEY**: Found in Supabase → Settings → API → `anon` `public` key

```
VITE_SUPABASE_URL=https://abcdefgh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## View Leads (Responses)

### Option A: Supabase Dashboard (easiest)

Go to Supabase → **Table Editor → leads** to see all submissions in a spreadsheet view.

### Option B: Export to CSV

In Supabase → Table Editor → leads → click the **CSV download** button.

### Option C: Build an admin panel

Sign in to your Supabase project and query:
```sql
SELECT * FROM leads ORDER BY created_at DESC;
```

---

## Deploy to Vercel (Free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. In **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy**

Your site will be live on `your-project.vercel.app` in ~1 minute.

---

## Customization

| What to change | Where |
|---|---|
| Phone number | `src/components/vlane/Footer.jsx` + `src/components/vlane/LeadForm.jsx` |
| Email address | `src/components/vlane/Footer.jsx` + `src/components/vlane/LeadForm.jsx` |
| Property specs | `src/components/vlane/ProjectHighlights.jsx` |
| Hero text | `src/components/vlane/HeroSection.jsx` |
| Colors | `src/index.css` (CSS variables) |

---

## File Structure

```
vlane/
├── src/
│   ├── components/vlane/
│   │   ├── HeroSection.jsx
│   │   ├── ProjectHighlights.jsx
│   │   ├── LeadForm.jsx
│   │   ├── FormStepIndicator.jsx
│   │   ├── StepRole.jsx
│   │   ├── StepDetails.jsx
│   │   ├── StepRequirements.jsx
│   │   ├── StepSchedule.jsx
│   │   └── Footer.jsx
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── supabase_migration.sql   ← run this in Supabase SQL editor
├── .env.example             ← copy to .env.local and fill in
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```
