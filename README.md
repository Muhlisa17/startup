# Ayollar Salomatligi - Women's Health & Wellness Platform

A comprehensive, culturally-sensitive femtech platform for Uzbekistan with support for Uzbek and Russian languages. The platform connects women with healthcare providers, psychologists, fitness instructors, and wellness services.

## Features

### User Roles
- **Client (Mijoz)**: Browse services, book appointments, track menstrual cycle, access health library
- **Service Provider**: Manage appointments, availability, earnings, and client interactions
- **Admin**: Platform analytics, user management, provider oversight, and system configuration

### Core Features
- 🌐 **Multi-language Support**: Full Uzbek and Russian translation
- 🎨 **Theme Toggle**: Light/Dark mode with persistent preference
- 📅 **Service Booking**: Online and offline consultations with date/time selection
- 💳 **Payment Integration**: Support for Click, Payme, Uzcard, and bank cards
- 📊 **Cycle Tracker**: Menstrual cycle tracking with symptom logging and predictions
- 🤰 **Pregnancy Tips**: Trimester-specific guidance and health information
- 👨‍👩‍👧 **Family Counseling**: Professional family therapy services
- 📚 **Health Library**: Curated articles and wellness content
- 📈 **Admin Analytics**: Comprehensive platform performance metrics

### Service Categories
- **Shifokorlar (Doctors)**: Gynecology, Endocrinology, General Practice
- **Psixologlar (Psychologists)**: Family therapy, Clinical psychology
- **Yoga va Fitness**: Yoga classes, Fitness training
- **Homiladorlik (Pregnancy)**: Pregnancy guidance and support
- **Oilaviy Maslahatlar (Family Counseling)**: Family relationship support

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Charts**: Recharts
- **Date Handling**: date-fns

## Design System

### Color Palette
- **Primary**: Calming lavender purple (oklch(0.62 0.15 285))
- **Secondary**: Soft mint/teal accent (oklch(0.85 0.08 180))
- **Accent**: Soft rose accent (oklch(0.78 0.12 320))
- **Background**: Soft off-white with warmth

### Typography
- **Sans**: Geist
- **Mono**: Geist Mono

## Project Structure

```
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── profile/
│   │   ├── settings/
│   │   └── service-history/
│   ├── (services)/
│   │   ├── doctors/
│   │   ├── psychologists/
│   │   ├── fitness/
│   │   ├── cycle-tracker/
│   │   ├── pregnancy-tips/
│   │   ├── family-counseling/
│   │   └── health-library/
│   ├── (booking)/
│   │   ├── booking/[serviceType]/[providerId]/
│   │   └── payment/
│   └── (admin)/
│       └── admin/
│           ├── dashboard/
│           ├── users/
│           ├── providers/
│           ├── analytics/
│           └── settings/
├── components/
│   ├── ui/              # shadcn components
│   ├── sidebar.tsx
│   ├── dashboard-layout.tsx
│   ├── provider-card.tsx
│   ├── locale-switcher.tsx
│   └── theme-toggle.tsx
├── contexts/
│   ├── auth-context.tsx
│   ├── locale-context.tsx
│   └── theme-context.tsx
└── lib/
    ├── i18n.ts
    ├── mock-data.ts
    └── utils.ts
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment Variables

Create a `.env.local` file with the following variables (when implementing real backend):

```env
# Database (Supabase/Neon)
DATABASE_URL=

# Payment Gateways
CLICK_API_KEY=
PAYME_API_KEY=
UZCARD_API_KEY=

# Email Service
SMTP_HOST=
SMTP_USER=
SMTP_PASSWORD=
```

## Features by Role

### Client Features
- Service provider browsing with filters
- Online/Offline booking system
- Menstrual cycle tracking
- Pregnancy tips and guidance
- Health library access
- Service history and records
- Payment integration

### Provider Features
- Appointment management
- Schedule and availability control
- Client interaction tracking
- Earnings and statistics
- Profile customization

### Admin Features
- User and provider management
- Platform analytics and insights
- Revenue tracking
- Service usage statistics
- System configuration
- Content moderation

## Cultural Considerations

- Family-oriented messaging
- Privacy-focused design
- Modest imagery
- Support for Uzbek and Russian languages
- Integration with local payment systems (Click, Payme, Uzcard)
- Respect for traditional values

## Security Features

- Role-based access control (RBAC)
- Secure session management
- HTTPS/SSL encryption
- Sensitive data protection
- GDPR-like privacy compliance

## Future Enhancements

- SMS notifications via local providers
- Video consultation integration
- AI-powered health recommendations
- Wearable device integration
- Community forums
- Provider certification verification
- Multi-factor authentication

## License

This project is created for educational purposes as part of a femtech platform demonstration.

## Support

For support and inquiries, contact: support@ayollar.uz

---

Built with ❤️ for women's health in Uzbekistan
