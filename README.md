# ByWay Learning Management System

A modern, secure, and feature-rich Learning Management System (LMS) built with React, TypeScript, and Vite.

## 🚀 Features

- **Feature-First Architecture**: Organized by domain with clear separation of concerns
- **Secure Authentication**: Implements best practices for auth flows with React Hook Form and Zod validation
- **Modern UI**: Built with ShadCN UI components and Tailwind CSS for sleek, responsive design
- **Optimized Performance**: Minimizes re-renders with React.memo, useCallback, and context optimizations

## 🏗️ Project Structure

```
src/
├── components/         # Shared UI components
│   ├── layouts/        # Layout components (Auth, Main layouts)
│   └── ui/             # ShadCN UI components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and services
├── modules/            # Feature modules
│   ├── auth/           # Authentication features
│   │   ├── context/    # Auth context and provider
│   │   ├── hooks/      # Auth-specific hooks
│   │   ├── schemas/    # Zod validation schemas
│   │   └── services/   # API services for auth
│   ├── courses/        # (Future) Course-related features
│   └── users/          # (Future) User-related features
├── pages/              # Route components
│   ├── auth/           # Authentication pages
│   └── dashboard/      # User dashboard pages
└── types/              # TypeScript type definitions
```

## 🔧 Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn
```

3. Create a `.env.local` file in the root directory:

```
VITE_API_BASE_URL=http://your-api-url.com/api
```

4. Start the development server:

```bash
npm run dev
# or
yarn dev
```

## 🛠️ Tech Stack

- **Framework**: React with TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router v6
- **HTTP Client**: Axios

## 🔐 Security Features

- **JWT Authentication**: Stores tokens in HTTP-only, secure cookies
- **CSRF Protection**: Implements double-submit cookie pattern
- **Input Validation**: Client-side validation with Zod
- **Rate Limiting**: Client-side debounce on form submissions
- **Bot Detection**: Simple honeypot field implementation
- **Password Security**: Strong password requirements with regex validation

## 📱 Responsive Design

The application is fully responsive and optimized for:

- Mobile phones (<640px)
- Tablets (640px - 1024px)
- Desktops (>1024px)

## 🎨 Customizing Styles

### Tailwind Theme

You can customize the default theme in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: { /* your custom colors */ },
      // Add more custom colors here
    },
    // Add custom fonts, spacing, etc.
  }
}
```

### Adding New UI Components

To add new ShadCN UI components:

1. Create a new file in `src/components/ui/`
2. Follow the ShadCN UI component structure
3. Import and use the component in your pages or other components

## 🔄 Adding New Features/Modules

To extend the application with new features:

1. Create a new folder in `src/modules/` for your feature
2. Follow the existing module structure (context, hooks, services, etc.)
3. Create corresponding pages in `src/pages/`
4. Add routes to `src/App.tsx`

## 🚢 Deployment

### Building for Production

```bash
npm run build
# or
yarn build
```

This creates a `dist` directory with production-ready assets.

### Deployment Recommendations

- **Vercel**: Ideal for React applications, with simple environment variable management and preview URLs
- **Netlify**: Great for static sites with easy form handling and serverless functions
- **Cloudflare Pages**: Excellent for global distribution with edge functions

## 📝 License

This project is licensed under the MIT License.
