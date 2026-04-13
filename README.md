# School Website with Admin Panel

A dynamic school website built with **Next.js 15**, **Vercel Postgres**, and **Vercel Blob** featuring a comprehensive admin panel for managing content, staff, announcements, and activities with image uploads.

## Features

### Admin Panel
- **Dashboard** - Overview statistics and recent activity
- **Site Content** - Edit school name, tagline, contact info, stats
- **Staff Management** - CRUD with **photo upload**, departments, status
- **Announcements** - Create/edit with **poster image upload**, priority levels
- **Activities Gallery** - Manage with **photo upload**, categories, featured items

### Public Website
- Professional homepage with hero, stats, announcements, staff, activities
- Staff directory with filtering
- Announcements board
- Activities photo gallery
- Responsive design with elegant minimal animations

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Database**: Vercel Postgres (PostgreSQL)
- **Image Storage**: Vercel Blob (public CDN)
- **Auth**: JWT with HTTP-only cookies, bcrypt
- **Styling**: Tailwind CSS v4
- **Animations**: Motion (Framer Motion)
- **Deployment**: Vercel

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Vercel Storage

#### Create Postgres Database
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage** > **Create Database** > **Postgres**
3. Copy the connection string

#### Create Blob Store
1. Go to **Storage** > **Create Database** > **Blob**
2. Copy the `BLOB_READ_WRITE_TOKEN`

### 3. Configure Environment Variables

Create `.env.local`:
```env
# Vercel Postgres
POSTGRES_URL="postgres://username:password@hostname:5432/verceldb"

# Vercel Blob
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_xxxxx"

# Auth
JWT_SECRET="your-secret-key"
```

### 4. Initialize Database

Create the database schema:
```bash
# Connect to your Vercel Postgres and run:
psql "your-postgres-url" -f lib/schema.sql
```

Or use Vercel's SQL editor in the dashboard to run `lib/schema.sql`.

### 5. Seed Initial Data
```bash
# Update lib/seed.ts with your connection, then run:
npx tsx lib/seed.ts
```

### 6. Start Development
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
Schoolwebsite/
├── lib/
│   ├── db.ts              # Vercel Postgres queries
│   ├── blob.ts            # Vercel Blob upload utilities
│   ├── auth.ts            # JWT authentication
│   ├── session.ts         # Session management
│   ├── schema.sql         # Database schema
│   └── seed.ts            # Initial data seeding
├── src/
│   ├── app/
│   │   ├── admin/                  # Admin panel pages
│   │   ├── api/                    # API routes
│   │   │   ├── auth/              # Login, verify, logout
│   │   │   ├── upload/            # Image upload endpoint
│   │   │   ├── content/           # Site content CRUD
│   │   │   ├── staff/             # Staff CRUD + image upload
│   │   │   ├── announcements/     # Announcements CRUD + upload
│   │   │   └── activities/        # Activities CRUD + upload
│   │   ├── login/                 # Admin login
│   │   ├── page.tsx               # Public homepage
│   │   └── ...
│   ├── components/
│   │   └── FileUpload.tsx         # Reusable image upload component
│   └── context/AuthContext.tsx
├── middleware.ts                   # Route protection
└── package.json
```

## Image Upload Flow

1. Admin selects image in form
2. File sent to `/api/upload` via FormData
3. Server uploads to Vercel Blob
4. Returns public URL
5. URL saved to database record
6. Image served from CDN

## Vercel Deployment

### Deploy to Vercel
```bash
vercel
```

### Environment Variables on Vercel
Add these in Vercel Dashboard > Settings > Environment Variables:
- `POSTGRES_URL` (auto-added if linked to Postgres)
- `BLOB_READ_WRITE_TOKEN` (auto-added if linked to Blob)
- `JWT_SECRET`
- `NEXTAUTH_SECRET`

### Storage Links
1. Go to Vercel project settings
2. **Storage** > **Add** > Select your Postgres and Blob stores
3. Environment variables auto-configured

## Admin Credentials

Default (after seeding):
- **Email**: `admin@school.edu`
- **Password**: `admin123`

## API Endpoints

### Upload
- `POST /api/upload` - Upload image to Vercel Blob

### Auth
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify session
- `POST /api/auth/logout` - Logout

### Content
- `GET /api/content` - Get all site content
- `PUT /api/content` - Update content

### Staff/Announcements/Activities
- `GET /api/[resource]` - List all
- `POST /api/[resource]` - Create (with image upload)
- `PUT /api/[resource]` - Update (with image upload)
- `DELETE /api/[resource]?id=` - Delete (removes image from Blob)

## Vercel Free Tier Limits

- **Vercel Postgres**: 256MB storage
- **Vercel Blob**: 1GB storage
- **Bandwidth**: 100GB/month

More than sufficient for most school websites!

## License

MIT
