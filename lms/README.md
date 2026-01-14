# Library Management System

A full-stack library management system built with React, Vite, Tailwind CSS, and Supabase.

## Features

- 📚 **Book Management**: Add, view, and manage books with cover images and PDFs
- 👥 **Student Management**: Track students with department, course, and year information
- 📖 **Issue/Return System**: Issue books to students and track returns
- 🔐 **Authentication**: Role-based access (Student/Teacher)
- 📊 **Dashboard**: Overview of books, issues, and students
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Heroicons

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works!)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd lms
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Supabase**:
   - Create a Supabase project at https://supabase.com
   - Get your API keys from Settings → API
   - Create `.env.local` file:
     ```env
     VITE_SUPABASE_URL=your-project-url
     VITE_SUPABASE_ANON_KEY=your-anon-key
     ```

4. **Set up database**:
   - Run SQL scripts from `SUPABASE_SETUP.md`
   - Create tables and policies
   - Add default books (optional): `INSERT_50_BOOKS.sql`

5. **Run development server**:
   ```bash
   npm run dev
   ```

6. **Open browser**:
   - Visit http://localhost:5173

## Documentation

- **Setup Guide**: `SUPABASE_SETUP.md`
- **Deployment**: `VERCEL_DEPLOYMENT.md`
- **Role Setup**: `ROLE_SETUP.md`

## Project Structure

```
lms/
├── src/
│   ├── api/          # Supabase API functions
│   ├── components/   # React components
│   ├── context/      # React context (Auth)
│   ├── pages/        # Page components
│   └── App.jsx       # Main app component
├── public/           # Static assets
└── dist/             # Build output
```

## Environment Variables

Create `.env.local`:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Deployment

See `VERCEL_DEPLOYMENT.md` for detailed deployment instructions.

### Quick Deploy to Vercel:

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

## Features in Detail

### For Students:
- View available books
- See issued books
- Profile management

### For Teachers:
- Add/edit books
- Issue books to students
- Track returns and overdue books
- Manage student records

## License

MIT

## Support

For issues and questions, please check the documentation files or create an issue in the repository.
