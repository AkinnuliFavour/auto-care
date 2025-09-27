# CarKeep - Vehicle Maintenance Tracker

![CarKeep Logo](public/favicon.ico)

A comprehensive vehicle maintenance tracking application built with Next.js, designed to help individuals and businesses manage their vehicle fleets efficiently. Never miss a service again with smart reminders, detailed analytics, and complete maintenance history tracking.

## 🚗 Features

### Core Functionality

- **Vehicle Management**: Add unlimited vehicles with detailed specifications, photos, and maintenance history
- **Service Tracking**: Log maintenance services with costs, parts used, and detailed notes
- **Smart Reminders**: Set up automated reminders based on mileage, time intervals, or custom schedules
- **Cost Analytics**: Track expenses, analyze trends, and generate detailed reports
- **Document Storage**: Upload and store maintenance receipts, manuals, and other documents

### User Experience

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Automatic theme switching with manual override
- **Progressive Web App**: Install as a native app on mobile devices
- **Real-time Updates**: Live data synchronization across devices
- **Offline Support**: Basic functionality works without internet connection

### Security & Privacy

- **Secure Authentication**: NextAuth.js with multiple OAuth providers
- **Data Encryption**: All sensitive data is encrypted at rest and in transit
- **Role-based Access**: Different permission levels for individual users and teams
- **GDPR Compliant**: Built with privacy regulations in mind

## 🛠️ Tech Stack

### Frontend

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **Framer Motion** - Animation library
- **Recharts** - Data visualization
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend & Database

- **Prisma** - Database ORM with type safety
- **PostgreSQL** - Primary database
- **NextAuth.js** - Authentication framework
- **UploadThing** - File upload service
- **Resend** - Email service

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Commitlint** - Commit message linting

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.17 or later
- **npm** or **yarn** or **pnpm**
- **PostgreSQL** 13 or later (for local development)
- **Git** for version control

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/carkeep.git
cd carkeep
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Setup

Copy the example environment file and configure your variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/car_maintenance"

# NextAuth.js
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# OAuth Providers (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# Uploadthing
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"

# Email (Resend)
RESEND_API_KEY="your-resend-api-key"
FROM_EMAIL="noreply@yourdomain.com"

# App Configuration
APP_NAME="Car Maintenance Tracker"
APP_URL="http://localhost:3000"
```

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push database schema
npm run db:push

# (Optional) Seed with sample data
npm run db:seed
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
carkeep/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Authentication pages
│   │   ├── dashboard/         # Main application pages
│   │   │   ├── analytics/     # Analytics dashboard
│   │   │   ├── reminders/     # Reminders management
│   │   │   ├── services/      # Service history
│   │   │   ├── vehicles/      # Vehicle management
│   │   │   └── layout.tsx     # Dashboard layout
│   │   ├── api/               # API routes
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Base UI components (shadcn/ui)
│   │   ├── common/           # Common application components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   └── charts/           # Chart components
│   ├── data/                 # Mock data and utilities
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions and configurations
│   └── types/                # TypeScript type definitions
├── prisma/                   # Database schema and migrations
├── public/                   # Static assets
├── docs/                     # Documentation
└── ...config files
```

## 🗄️ Database Schema

The application uses Prisma with PostgreSQL. Key models include:

- **User**: User accounts and authentication
- **Vehicle**: Vehicle information and specifications
- **Service**: Maintenance service records
- **Reminder**: Scheduled maintenance reminders
- **Document**: File attachments and documents

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:push      # Push schema changes to database
npm run db:migrate   # Create and run migrations
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with sample data
npm run db:reset     # Reset database and seed

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 🔐 Authentication

CarKeep supports multiple authentication methods:

- **Email/Password**: Traditional email and password authentication
- **Google OAuth**: Sign in with Google account
- **GitHub OAuth**: Sign in with GitHub account

Configure OAuth providers in your `.env.local` file.

## 📱 Progressive Web App

The application is configured as a PWA and can be installed on mobile devices. Key PWA features:

- **Service Worker**: Offline functionality and caching
- **Web App Manifest**: App metadata and icons
- **Responsive Design**: Optimized for all screen sizes

## 🎨 Theming

CarKeep uses a custom Tailwind CSS theme with automotive-inspired colors:

- **Primary**: Deep blue (#0ea5e9)
- **Secondary**: Steel gray (#64748b)
- **Success**: Emerald green (#059669)
- **Warning**: Amber (#f59e0b)
- **Danger**: Deep red (#dc2626)

The app supports both light and dark modes with automatic system detection.

## 📊 Analytics & Reporting

The analytics dashboard provides:

- **Cost Tracking**: Monthly and yearly expense breakdowns
- **Service History**: Complete maintenance timeline
- **Vehicle Comparison**: Cost analysis across vehicles
- **Trend Analysis**: Predictive maintenance insights
- **Export Functionality**: Download reports in various formats

## 🔒 Security Features

- **CSRF Protection**: Built-in CSRF token validation
- **Rate Limiting**: API rate limiting to prevent abuse
- **Input Validation**: Comprehensive input sanitization
- **Secure Headers**: Security headers with Helmet
- **Data Encryption**: Sensitive data encryption

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style and conventions
- Write comprehensive tests for new features
- Update documentation for API changes
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋 Support

If you have any questions or need help:

- **Documentation**: Check the [docs/](docs/) folder
- **Issues**: Open an issue on GitHub
- **Discussions**: Join our GitHub Discussions
- **Email**: support@carkeep.com

## 🗺️ Roadmap

### Upcoming Features

- [ ] Mobile app (React Native)
- [ ] Team collaboration features
- [ ] Advanced reporting and analytics
- [ ] Integration with OBD-II devices
- [ ] Maintenance scheduling optimization
- [ ] Multi-language support

### Version History

- **v0.1.0**: Initial release with core features
  - Vehicle management
  - Service tracking
  - Basic reminders
  - Analytics dashboard

---

Built with ❤️ using Next.js and modern web technologies.
