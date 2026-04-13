# Kinetic Kids - Sensory Development Studio

Website for Kinetic Kids, a therapist-designed sensory development studio in Pearland, TX. Co-founded by an occupational therapist and speech-language pathologists, the studio helps children build regulation skills through structured sensory experiences.

## Tech Stack

**Client** — React 19, React Router 7, Vite 8, Lucide React icons

**Server** — Express 4, Sequelize 6, PostgreSQL, Nodemailer

## Project Structure

```
├── client/                 # React SPA
│   └── src/
│       ├── components/     # Shared components (Navbar, Footer, Hero, etc.)
│       ├── pages/          # Route pages (Home, About, Services, Contact)
│       ├── styles/         # Global CSS
│       └── assets/         # Static assets (logo, images)
├── server/                 # Express API
│   ├── config/             # Database configuration
│   ├── controllers/        # Route handlers
│   ├── models/             # Sequelize models (Booking, Contact, Service, Testimonial)
│   ├── routes/             # API routes (bookings, contacts, services, testimonials)
│   ├── migrations/         # Database migrations
│   ├── seeders/            # Seed data
│   └── server.js           # Entry point
└── package.json            # Root scripts (concurrently runs client + server)
```

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Install

```bash
npm run install:all
```

### Development

```bash
# Run both client and server
npm run dev

# Or run individually
npm run client    # Vite dev server (http://localhost:3000)
npm run server    # Express API with nodemon
```

### Database

```bash
cd server
npx sequelize-cli db:migrate    # Run migrations
npx sequelize-cli db:seed:all   # Seed data
npx sequelize-cli db:migrate:undo:all && npx sequelize-cli db:migrate  # Reset
```

### Build

```bash
npm run build     # Builds client to client/dist
npm start         # Starts production server
```
