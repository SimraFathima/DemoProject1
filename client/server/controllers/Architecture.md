# Developer Portfolio Architecture

## 1. System Overview

The application will use a decoupled architecture:

- **Frontend:** React 19 + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB with Mongoose
- **Email:** Nodemailer
- **Deployment:** Vercel for frontend, Render/Railway/VPS for backend
- **State Management:** Zustand for client state
- **Server State:** TanStack React Query
- **Routing:** React Router
- **Animation:** Framer Motion for component transitions, GSAP for timeline-based interactions, Lenis for smooth scrolling
- **Styling:** TailwindCSS with a centralized design-token strategy

The frontend will consume versioned REST APIs from the backend. All portfolio content will be stored in MongoDB rather than embedded directly in UI components.

---

## 2. Repository Structure

```text
portfolio/
├── client/
│   ├── public/
│   │   ├── favicon/
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── site.webmanifest
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.jsx
│   │   │   ├── router.jsx
│   │   │   ├── providers.jsx
│   │   │   └── routeConfig.js
│   │   │
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   ├── animations/
│   │   │   └── fonts/
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── navigation/
│   │   │   ├── sections/
│   │   │   ├── project/
│   │   │   ├── blog/
│   │   │   ├── contact/
│   │   │   └── loading/
│   │   │
│   │   ├── config/
│   │   │   ├── environment.js
│   │   │   ├── navigation.js
│   │   │   └── siteMetadata.js
│   │   │
│   │   ├── features/
│   │   │   ├── home/
│   │   │   ├── projects/
│   │   │   ├── experience/
│   │   │   ├── blog/
│   │   │   ├── contact/
│   │   │   └── resume/
│   │   │
│   │   ├── hooks/
│   │   │   ├── useTheme.js
│   │   │   ├── useLenis.js
│   │   │   ├── useMediaQuery.js
│   │   │   ├── useScrollProgress.js
│   │   │   └── useReducedMotion.js
│   │   │
│   │   ├── lib/
│   │   │   ├── apiClient.js
│   │   │   ├── queryClient.js
│   │   │   ├── analytics.js
│   │   │   └── animations.js
│   │   │
│   │   ├── services/
│   │   │   ├── projectService.js
│   │   │   ├── blogService.js
│   │   │   ├── profileService.js
│   │   │   └── contactService.js
│   │   │
│   │   ├── stores/
│   │   │   ├── themeStore.js
│   │   │   ├── uiStore.js
│   │   │   └── filterStore.js
│   │   │
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   ├── tokens.css
│   │   │   └── animations.css
│   │   │
│   │   ├── utils/
│   │   │   ├── formatDate.js
│   │   │   ├── seo.js
│   │   │   ├── image.js
│   │   │   └── validation.js
│   │   │
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── environment.js
│   │   │   └── mail.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── profileController.js
│   │   │   ├── projectController.js
│   │   │   ├── experienceController.js
│   │   │   ├── blogController.js
│   │   │   └── contactController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   ├── notFound.js
│   │   │   ├── rateLimiter.js
│   │   │   ├── requestLogger.js
│   │   │   ├── securityHeaders.js
│   │   │   └── validateRequest.js
│   │   │
│   │   ├── models/
│   │   │   ├── Profile.js
│   │   │   ├── Project.js
│   │   │   ├── Experience.js
│   │   │   ├── Skill.js
│   │   │   ├── BlogPost.js
│   │   │   └── ContactMessage.js
│   │   │
│   │   ├── routes/
│   │   │   ├── profileRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── experienceRoutes.js
│   │   │   ├── skillRoutes.js
│   │   │   ├── blogRoutes.js
│   │   │   └── contactRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── profileService.js
│   │   │   ├── projectService.js
│   │   │   ├── blogService.js
│   │   │   ├── contactService.js
│   │   │   └── mailService.js
│   │   │
│   │   ├── validators/
│   │   │   ├── projectValidator.js
│   │   │   ├── blogValidator.js
│   │   │   └── contactValidator.js
│   │   │
│   │   ├── utils/
│   │   │   ├── asyncHandler.js
│   │   │   ├── apiResponse.js
│   │   │   ├── slug.js
│   │   │   └── pagination.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── scripts/
│   │   └── seedDatabase.js
│   ├── .env.example
│   └── package.json
│
├── README.md
└── LICENSE
```

---

## 3. Frontend Architecture

### Application Layer

The `app` layer owns:

- Global providers
- React Query configuration
- Router configuration
- Theme initialization
- Error boundaries
- Application-wide layout

### Feature Layer

Each feature owns its:

- Page components
- API hooks
- Feature-specific UI
- Validation logic
- Data transformation
- Loading and error states

Example features:

- Home
- Projects
- Experience
- Blog
- Contact
- Resume

### Component Layer

Components will be divided into:

- **Common:** Buttons, badges, tooltips, modals, inputs, image wrappers
- **Layout:** Header, footer, page shell, section wrapper
- **Sections:** Hero, about, skills, experience, featured projects
- **Domain Components:** Project cards, blog cards, timeline entries, contact form

Components should receive data and callbacks through props and remain independent of API implementation wherever possible.

---

## 4. Backend Architecture

The backend will follow a layered structure:

1. **Routes**
   - Define HTTP paths and middleware
   - Delegate work to controllers

2. **Controllers**
   - Parse requests
   - Call services
   - Return standardized responses

3. **Services**
   - Contain business logic
   - Coordinate database and email operations
   - Remain independent of Express request and response objects

4. **Models**
   - Define Mongoose schemas
   - Define indexes and data constraints

5. **Validators**
   - Validate and sanitize incoming data
   - Protect controllers from malformed requests

6. **Middleware**
   - Error handling
   - Rate limiting
   - Security headers
   - Request logging
   - CORS
   - Request validation

This separation keeps the application testable and allows future migration to an admin dashboard or CMS.

---

## 5. API Structure

All APIs will be versioned under:

```text
/api/v1
```

### Health

```text
GET /api/v1/health
```

Returns service and database health information.

### Profile

```text
GET /api/v1/profile
```

Returns identity, biography, availability, social links, resume link, and SEO metadata.

### Projects

```text
GET /api/v1/projects
GET /api/v1/projects/featured
GET /api/v1/projects/:slug
```

Supported query parameters:

- `page`
- `limit`
- `category`
- `technology`
- `featured`
- `search`
- `sort`

### Experience

```text
GET /api/v1/experience
```

Returns professional experience ordered by start date or explicit display order.

### Skills

```text
GET /api/v1/skills
GET /api/v1/skills?category=frontend
```

### Blog

```text
GET /api/v1/blog
GET /api/v1/blog/featured
GET /api/v1/blog/:slug
```

Supported query parameters:

- `page`
- `limit`
- `tag`
- `search`
- `sort`

### Contact

```text
POST /api/v1/contact
```

The endpoint will:

- Validate and sanitize input
- Apply rate limiting
- Store the message in MongoDB
- Send notification email through Nodemailer
- Return a generic success response

Sensitive mail configuration will remain server-side.

### API Response Standards

Responses should use a consistent structure:

- Success status
- Data payload
- Pagination metadata where applicable
- Human-readable message
- Error code for failures
- Request identifier for diagnostics

---

## 6. Database Design

MongoDB will initially run locally through an environment-based connection string. The application will use the same repository and service abstractions when moving to MongoDB Atlas.

### Profile

Fields:

- Name
- Professional title
- Short biography
- Long biography
- Profile image
- Location
- Availability status
- Email
- Social links
- Resume URL
- SEO title
- SEO description
- Open Graph image
- Updated timestamp

Only one active profile document should exist.

### Project

Fields:

- Title
- Slug
- Short description
- Full description
- Featured image
- Gallery images
- Technologies
- Category
- Live URL
- Repository URL
- Role
- Responsibilities
- Outcomes
- Featured status
- Display order
- Published status
- SEO metadata
- Created timestamp
- Updated timestamp

Indexes:

- Unique index on `slug`
- Index on `featured`
- Index on `published`
- Index on `category`
- Index on `technologies`
- Index on `displayOrder`

### Experience

Fields:

- Company
- Position
- Location
- Employment type
- Start date
- End date
- Current status
- Summary
- Responsibilities
- Technologies
- Display order

Indexes:

- Index on start date
- Index on display order

### Skill

Fields:

- Name
- Category
- Proficiency level
- Icon identifier
- Display order
- Visibility status

Indexes:

- Index on category
- Index on display order

### BlogPost

Fields:

- Title
- Slug
- Excerpt
- Content
- Cover image
- Author
- Tags
- Reading time
- Published status
- Published date
- SEO title
- SEO description
- Canonical URL
- Created timestamp
- Updated timestamp

Indexes:

- Unique index on `slug`
- Index on published date
- Index on tags
- Index on published status

### ContactMessage

Fields:

- Name
- Email
- Subject
- Message
- Status
- Source
- IP hash
- User agent
- Created timestamp
- Processed timestamp

Indexes:

- Index on created timestamp
- Index on status
- Optional TTL index if message retention is required

No passwords or authentication credentials will be stored until an administrative system is introduced.

---

## 7. Performance Strategy

### Frontend

- Minimize JavaScript sent on the initial route
- Use route-level code splitting
- Avoid unnecessary global state
- Use React Query caching and stale-time configuration
- Cache immutable portfolio content aggressively
- Use production Vite builds with tree shaking
- Remove unused animation and icon imports
- Prefer CSS transitions for simple effects
- Defer nonessential analytics and animations
- Use `content-visibility` for below-the-fold sections where appropriate
- Prevent layout shifts with fixed media dimensions

### Backend

- Use lean Mongoose queries for read-only endpoints
- Return only required fields
- Add pagination to projects and blog posts
- Use indexes for frequently queried fields
- Avoid unbounded result sets
- Cache stable content at the CDN or API layer later
- Centralize error handling
- Apply request size limits
- Use compression in production
- Add health checks for deployment platforms

---

## 8. Scalability Strategy

The initial system will be a modular monolith. This is appropriate for a portfolio while preserving clear boundaries for future growth.

Scalability considerations:

- API versioning from the first release
- Service layer independent from Express
- Repository-compatible database access
- Configuration driven by environment variables
- Stateless backend suitable for horizontal scaling
- Pagination and indexes from the beginning
- Centralized logging and request IDs
- Future admin authentication can be added without restructuring public APIs
- Email delivery can later move to a queue or transactional email provider
- Image storage can later move from local/static assets to Cloudinary, S3, or an equivalent service
- MongoDB can migrate from local development to Atlas without application-level redesign

---

## 9. SEO Architecture

### Metadata

Each route should define:

- Unique title
- Meta description
- Canonical URL
- Open Graph title
- Open Graph description
- Open Graph image
- Twitter card metadata
- Author metadata

### Structured Data

Use JSON-LD for:

- `Person`
- `WebSite`
- `CreativeWork` or `SoftwareApplication` for projects
- `BlogPosting` for articles
- `BreadcrumbList` for nested pages

### Technical SEO

- Semantic HTML structure
- One primary heading per page
- Crawlable route URLs
- XML sitemap
- Robots configuration
- Canonical URLs
- Descriptive image alt text
- Fast initial render
- Mobile-friendly layout
- No important content hidden exclusively behind client interactions

Because Vite produces a client-rendered application, SEO-critical content should be available in the initial render strategy. For the strongest SEO outcome, static portfolio data may later be migrated to an SSR or prerendering layer while preserving the same component architecture.

---

## 10. Image Optimization

- Use responsive image dimensions
- Serve WebP or AVIF where supported
- Use appropriately sized thumbnails for project cards
- Lazy-load below-the-fold images
- Eager-load the primary profile or hero image
- Reserve image space using aspect ratios
- Use meaningful filenames and alt text
- Compress before deployment
- Avoid shipping original-resolution images to small cards
- Generate multiple image sizes for responsive layouts
- Keep decorative images out of the accessibility tree
- Move production media to an image CDN when the portfolio grows

---

## 11. Animation Strategy

### Framer Motion

Use for:

- Route transitions
- Component entrance and exit states
- Hover and focus states
- Modal transitions
- Staggered lists
- Shared layout transitions

### GSAP

Use for:

- Hero timeline sequences
- ScrollTrigger-driven storytelling
- Complex text reveals
- Pinned sections
- Horizontal scrolling sequences
- Precise multi-element choreography

GSAP and Framer Motion should have clearly separated ownership. The same element should not be controlled by both libraries.

### Lenis

Use for:

- Smooth scrolling
- Scroll synchronization with GSAP ScrollTrigger
- Consistent scroll behavior on supported devices

Lenis should be disabled or reduced for:

- Users who prefer reduced motion
- Low-power devices where smooth scrolling affects responsiveness
- Touch interactions where native scrolling is preferable

### Animation Rules

- Motion should communicate hierarchy or interaction
- Respect `prefers-reduced-motion`
- Avoid blocking content visibility
- Avoid animating layout-heavy properties
- Prefer transform and opacity
- Keep initial page load motion short
- Provide immediate feedback for controls

---

## 12. Theme Strategy

Use centralized design tokens for:

- Background colors
- Surface colors
- Text colors
- Accent colors
- Border colors
- Typography scale
- Spacing
- Radii
- Shadows
- Motion durations
- Z-index layers

The initial theme should support:

- Light mode
- Dark mode
- System preference detection
- Persisted user preference

Theme state belongs in Zustand. Theme initialization should occur before the main application renders where possible to avoid flashes of incorrect theme.

Color contrast must meet WCAG AA requirements. Accent colors should be used intentionally for calls to action, active states, links, and important highlights.

---

## 13. Responsive Strategy

Use a mobile-first layout system with defined responsive breakpoints.

### Mobile

- Single-column content
- Compact navigation with accessible menu
- Touch-friendly controls
- Reduced animation complexity
- Optimized media payloads
- Comfortable reading widths
- Native scrolling behavior where appropriate

### Tablet

- Two-column content where useful
- Expanded project grids
- Increased spacing
- Persistent navigation where appropriate

### Desktop

- Multi-column project and content layouts
- Advanced scroll interactions
- Larger visual compositions
- Maximum content width to preserve readability
- Keyboard-friendly navigation and hover enhancements

Responsive behavior should be based on content constraints rather than device names alone. All layouts must be tested at narrow mobile, standard tablet, laptop, and wide desktop widths.

---

## 14. Accessibility

- Use semantic landmarks such as header, nav, main, section, and footer
- Maintain logical heading hierarchy
- Provide visible keyboard focus states
- Ensure full keyboard navigation
- Use accessible labels for icon-only controls
- Add tooltips for unfamiliar icon actions
- Provide descriptive alt text
- Use appropriate form labels and error messages
- Associate validation errors with their fields
- Support screen readers for dynamic content
- Avoid color-only status communication
- Respect reduced motion preferences
- Ensure dialogs trap focus and restore it after closing
- Maintain sufficient contrast
- Keep touch targets large enough for mobile interaction
- Test with keyboard navigation, screen readers, and automated accessibility tooling

---

## 15. Code Splitting

Split code at route boundaries:

- Home
- Projects
- Project detail
- Experience
- Blog
- Blog detail
- Contact
- Resume

Additional split points:

- Blog editor or future admin features
- Lottie animations
- Swiper galleries
- GSAP-heavy interactive sections
- Large media viewers
- Nonessential analytics integrations

The home route should load only the components required for the first viewport and progressively load lower sections.

---

## 16. Lazy Loading

Lazy-load:

- Route components
- Below-the-fold sections
- Project galleries
- Blog content
- Lottie animations
- Noncritical fonts
- Large third-party integrations
- Embedded media
- Secondary navigation content

Do not lazy-load:

- Primary navigation
- Main heading and introduction
- Critical profile or hero media
- Primary call-to-action
- Essential accessibility controls

Every lazy-loaded component should provide a stable loading state that preserves layout dimensions and prevents cumulative layout shift.

---

## 17. Component Reusability

Reusable components should be designed around behavior and content contracts rather than individual pages.

Core reusable components:

- Button
- IconButton
- Link
- Badge
- SectionHeading
- Container
- Image
- Modal
- Tooltip
- Input
- Textarea
- Select
- FormField
- Skeleton
- EmptyState
- ErrorState
- ProjectCard
- BlogCard
- TimelineItem
- TechnologyTag
- SocialLinks
- PageTransition

Reusable design primitives should remain presentation-focused. API calls and feature-specific business rules should stay within feature modules or services.

---

## 18. State Management

### Zustand

Use for local client state:

- Theme preference
- Mobile menu state
- Active filters
- Modal state
- Scroll or navigation UI state
- User interface preferences

### React Query

Use for server state:

- Profile data
- Projects
- Experience
- Skills
- Blog posts
- Contact submission state

React Query should manage:

- Caching
- Loading states
- Error states
- Refetching
- Request deduplication
- Pagination
- Optimistic behavior where appropriate

API services should remain separate from components and hooks.

---

## 19. Forms and Validation

React Hook Form will manage the contact form.

Validation requirements:

- Required name
- Valid email format
- Subject length limits
- Message length limits
- User-friendly inline errors
- Disabled submission state while sending
- Success and failure feedback
- Server-side validation matching frontend rules
- Rate limiting and spam protection on the backend

The frontend must never rely exclusively on client-side validation.

---

## 20. Deployment Architecture

### Frontend

Vercel deployment:

- Production build through Vite
- Environment-based API URL
- SPA fallback configuration
- Cache headers for immutable assets
- Preview deployments for branches
- Sitemap and robots files included in deployment

### Backend

Render, Railway, or VPS deployment:

- Node.js production process
- Environment-based configuration
- MongoDB connection URI
- CORS allowlist
- Nodemailer credentials
- Health check endpoint
- Secure headers
- Request logging
- Graceful shutdown handling

### Database

Development:

- Local MongoDB instance
- Seed script for initial portfolio content

Production:

- MongoDB Atlas or managed MongoDB service
- Restricted network access
- Automated backups
- Separate databases for development, staging, and production
- Credentials stored only in deployment secrets

---

## 21. Environment Configuration

Separate configuration for:

- Development
- Test
- Staging
- Production

Frontend variables:

- API base URL
- Public site URL
- Analytics identifiers
- Feature flags

Backend variables:

- Port
- MongoDB URI
- CORS origins
- SMTP host
- SMTP port
- SMTP username
- SMTP password
- Notification recipient
- Environment name
- Rate limit configuration

Secrets must never be committed to the repository or exposed to the frontend.

---

## 22. Observability and Reliability

- Centralized Express error handler
- Structured request logging
- Request correlation IDs
- Health and readiness checks
- Database connection monitoring
- Graceful shutdown
- Frontend error boundary
- React Query error states
- Production error tracking integration
- Basic uptime monitoring
- Email failure logging without exposing message contents

---

## 23. Testing Strategy

### Frontend

- Component tests for reusable UI
- Form validation tests
- Router and navigation tests
- Accessibility tests
- Responsive visual checks
- Animation behavior checks where valuable

### Backend

- Controller tests
- Service tests
- Validator tests
- API integration tests
- Database model validation tests
- Contact email workflow tests
- Rate-limit tests

### End-to-End

Test critical flows:

- Home page loading
- Project filtering
- Project detail navigation
- Blog navigation
- Theme switching
- Contact form submission
- Keyboard navigation
- Mobile navigation

---

## 24. Architectural Principles

- Keep portfolio content data-driven
- Separate UI, server state, client state, and business logic
- Preserve stable public APIs
- Prefer a modular monolith before introducing microservices
- Optimize the critical rendering path
- Treat accessibility as a baseline requirement
- Make animations progressive enhancements
- Keep deployment configuration environment-specific
- Design image and content storage for future external providers
- Maintain a clear boundary between public portfolio APIs and future administrative features