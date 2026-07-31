# Diet Tracker

A comprehensive diet tracking web application built with React, Vite, Tailwind CSS, and Supabase.

## Features

- **User Authentication**: Email/password authentication via Supabase
- **Daily Food Logging**: Add food entries with name, calories, protein, carbs, fat, and meal type
- **Daily Dashboard**: Track total calories vs. goals with macro breakdown charts
- **Customizable Goals**: Set and edit daily calorie and macro goals
- **Food Search**: Autocomplete search against a local database of 50 common food items
- **History View**: 7-day line chart of calorie intake
- **Entry Management**: Edit and delete existing food entries
- **Mobile Responsive**: Works on all device sizes

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Charts**: Recharts
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account (free tier available)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd diet-tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Supabase**:
   
   a. Create a new project at [https://supabase.com](https://supabase.com)
   
   b. Go to your project's SQL Editor and run the schema from `supabase/schema.sql`
   
   c. Get your Supabase URL and anon key:
      - Go to Project Settings > API
      - Copy `Project URL` and `anon` key

4. **Configure environment variables**:
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

5. **Enable email/password authentication**:
   - Go to Authentication > Providers in Supabase dashboard
   - Enable Email provider
   - Set up SMTP or use Supabase's built-in email service

6. **Run the development server**:
   ```bash
   npm run dev
   ```

7. **Open the app**:
   Visit [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

## Project Structure

```
diet-tracker/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── SignIn.tsx
│   │   │   └── SignUp.tsx
│   │   ├── Dashboard/
│   │   │   ├── DailySummary.tsx
│   │   │   └── HistoryChart.tsx
│   │   ├── FoodEntry/
│   │   │   ├── FoodEntryForm.tsx
│   │   │   └── FoodEntryList.tsx
│   │   └── Settings/
│   │       └── GoalSettings.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── data/
│   │   └── foodDatabase.json
│   ├── lib/
│   │   ├── supabaseClient.ts
│   │   ├── useFoodDatabase.ts
│   │   └── useFoodEntries.ts
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── SignInPage.tsx
│   │   └── SignUpPage.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── supabase/
│   └── schema.sql
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

## Data Model

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| email | TEXT | User email |
| daily_calorie_goal | INTEGER | Daily calorie goal |
| protein_goal | INTEGER | Daily protein goal (g) |
| carb_goal | INTEGER | Daily carb goal (g) |
| fat_goal | INTEGER | Daily fat goal (g) |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### Food Entries Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to users |
| name | TEXT | Food name |
| calories | INTEGER | Calories |
| protein | NUMERIC | Protein in grams |
| carbs | NUMERIC | Carbohydrates in grams |
| fat | NUMERIC | Fat in grams |
| meal_type | TEXT | breakfast, lunch, dinner, or snack |
| logged_at | TIMESTAMP | When the food was logged |
| created_at | TIMESTAMP | Creation timestamp |

## Environment Variables

| Variable | Description |
|----------|-------------|
| VITE_SUPABASE_URL | Your Supabase project URL |
| VITE_SUPABASE_ANON_KEY | Your Supabase anon key |

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## License

MIT
