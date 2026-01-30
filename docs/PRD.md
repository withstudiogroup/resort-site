# PRD: Luxury Resort Homepage

## 1. Overview

### 1.1 Project Summary
Velaa Private Island 웹사이트를 참고한 럭셔리 리조트 홈페이지 개발

### 1.2 Reference Site Analysis
**URL**: https://www.velaaprivateisland.com/

**핵심 특징**:
- 풀스크린 히어로 섹션 with 슬라이드쇼
- 감성적인 타이포그래피 ("It began with a dream")
- 고품질 이미지 중심 디자인
- 부드러운 스크롤 애니메이션
- 미니멀하고 우아한 UI
- 모바일 반응형 디자인

---

## 2. Site Structure

### 2.1 Navigation Menu
```
- Home
- Villas (Accommodation)
- Dining
- Activities
- Spa
- Wellbeing
- Kids Club
- Events & News
- Celebrations
- Magazine
- Contact
```

### 2.2 Page Structure

#### Homepage Sections
1. **Hero Section** - Full-screen slideshow with tagline
2. **Introduction** - Brand story with elegant typography
3. **Villas Preview** - Image carousel with "View Villas" CTA
4. **Experience Section** - Grid layout (Kids Club, Dining)
5. **Activities Grid** - Tavaru, Sunset Cruises, Golf, Aragu, Underwater, Cloud 9
6. **Owner's Message** - Personal quote with signature
7. **Footer** - Contact, Address, Social links

---

## 3. Design Specifications

### 3.1 Color Palette
```css
:root {
  --primary-gold: #C9A86C;
  --primary-dark: #1A1A1A;
  --white: #FFFFFF;
  --off-white: #F8F6F3;
  --gray-light: #E5E5E5;
  --gray-medium: #888888;
  --text-dark: #333333;
}
```

### 3.2 Typography
```css
/* Headings - Serif font for elegance */
font-family: 'Playfair Display', 'Georgia', serif;

/* Body - Clean sans-serif */
font-family: 'Montserrat', 'Helvetica Neue', sans-serif;

/* Accent text */
font-family: 'Cormorant Garamond', serif;
```

### 3.3 Design Principles
- **Whitespace**: Generous spacing for luxury feel
- **Images**: Full-bleed, high-resolution photography
- **Animation**: Subtle fade-ins, parallax scrolling
- **Typography**: Large, elegant headlines with thin weights
- **CTA Buttons**: Minimal, text-based with underline hover

---

## 4. Technical Requirements

### 4.1 Tech Stack
```yaml
Frontend:
  - Framework: Next.js 14+ (App Router)
  - Styling: Tailwind CSS
  - Animation: Framer Motion
  - Image Optimization: next/image
  - Icons: Lucide React

Build:
  - TypeScript
  - ESLint + Prettier
```

### 4.2 Performance Targets
| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| Lighthouse Score | > 90 |
| Mobile Score | > 85 |

### 4.3 Browser Support
- Chrome 90+
- Safari 14+
- Firefox 90+
- Edge 90+
- Mobile Safari (iOS 14+)
- Chrome Mobile

---

## 5. Component Specifications

### 5.1 Header/Navigation
```typescript
interface HeaderProps {
  logo: string;
  menuItems: MenuItem[];
  transparent?: boolean; // Transparent on hero
  sticky?: boolean;
}
```
**Features**:
- Transparent header over hero
- Sticky on scroll with background
- Hamburger menu for mobile
- Book button in header

### 5.2 Hero Section
```typescript
interface HeroProps {
  slides: {
    image: string;
    video?: string;
    title: string;
    subtitle?: string;
  }[];
  autoplay?: boolean;
  interval?: number;
}
```
**Features**:
- Full-viewport height
- Image/Video slideshow
- Animated text overlay
- Pagination dots
- Scroll indicator

### 5.3 Villa Card
```typescript
interface VillaCardProps {
  name: string;
  description: string;
  images: string[];
  specs: {
    size: string;
    guests: number;
    bedrooms: number;
    bathrooms: number;
    poolSize?: string;
  };
  category: 'residence' | 'family' | 'romantic' | 'standard';
}
```

### 5.4 Image Carousel
```typescript
interface CarouselProps {
  images: string[];
  autoplay?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  aspectRatio?: '16/9' | '4/3' | 'square';
}
```

### 5.5 Activity Grid
```typescript
interface ActivityGridProps {
  items: {
    title: string;
    image: string;
    link: string;
    category: string;
  }[];
  layout: 'masonry' | 'grid';
}
```

### 5.6 Footer
```typescript
interface FooterProps {
  logo: string;
  address: Address;
  contact: ContactInfo;
  socialLinks: SocialLink[];
  badges?: Badge[]; // Forbes, Virtuoso etc.
}
```

---

## 6. Pages Specification

### 6.1 Homepage (/)
| Section | Content |
|---------|---------|
| Hero | 4 slides with resort imagery |
| Intro | Brand story paragraph |
| Villas | 3-image carousel + CTA |
| Experience | 2-column grid |
| Activities | 6-item masonry grid |
| Quote | Owner testimonial |
| Footer | Full footer |

### 6.2 Villas (/villas)
| Section | Content |
|---------|---------|
| Hero | Category headline |
| Categories | Residences, Family, Romantic, Standard |
| Villa Cards | Image gallery + specs + CTAs |
| Island Booking | Full island rental info |
| Butler Service | Service highlight |

### 6.3 Dining (/dining)
| Section | Content |
|---------|---------|
| Hero | Dining imagery |
| Restaurants | Aragu, Tavaru, etc. |
| Each Restaurant | Gallery, Menu preview, Hours |

### 6.4 Activities (/activities)
| Section | Content |
|---------|---------|
| Hero | Activity montage |
| Categories | Water, Land, Wellness |
| Activity Cards | Image + description + booking |

### 6.5 Spa (/spa)
| Section | Content |
|---------|---------|
| Hero | Spa imagery |
| Treatments | Grid of services |
| Facilities | Cloud 9, treatment rooms |
| Booking | Reservation CTA |

### 6.6 Contact (/contact)
| Section | Content |
|---------|---------|
| Map | Location map |
| Form | Contact form |
| Info | Address, phone, email |

---

## 7. Interactive Features

### 7.1 Booking Widget
```typescript
interface BookingWidgetProps {
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  villaType?: string;
}
```
- Floating "Book" button
- Modal or slide-out panel
- Date picker
- Guest selector
- Villa type filter

### 7.2 Gallery Lightbox
- Full-screen image view
- Swipe navigation
- Zoom capability
- Keyboard navigation

### 7.3 Cookie Consent
- GDPR compliant banner
- Preference management
- Persistent storage

---

## 8. Animation Specifications

### 8.1 Scroll Animations
```typescript
// Fade in on scroll
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' }
};

// Parallax effect
const parallax = {
  y: ['0%', '20%'],
  transition: { ease: 'linear' }
};
```

### 8.2 Page Transitions
- Fade transitions between pages
- Smooth scroll behavior
- Loading states with skeleton

### 8.3 Micro-interactions
- Button hover effects
- Link underline animations
- Image hover zoom
- Menu item transitions

---

## 9. SEO & Metadata

### 9.1 Meta Tags
```typescript
const metadata = {
  title: 'Resort Name | Luxury Island Resort',
  description: 'Experience ultimate luxury...',
  keywords: 'luxury resort, private island, maldives',
  openGraph: {
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};
```

### 9.2 Structured Data
- Organization schema
- Hotel schema
- LocalBusiness schema
- BreadcrumbList

---

## 10. Assets Required

### 10.1 Images
| Category | Count | Dimensions |
|----------|-------|------------|
| Hero Slides | 4-6 | 1920x1080+ |
| Villa Photos | 20-30 | 1600x900+ |
| Dining | 10-15 | 1600x900+ |
| Activities | 15-20 | 1200x800+ |
| Spa | 8-10 | 1600x900+ |
| Team/Owner | 2-3 | 800x800 |

### 10.2 Icons
- Menu hamburger
- Close (X)
- Arrow (left/right)
- Social (Instagram, Facebook, Pinterest)
- Amenity icons (bed, bath, pool, size)

### 10.3 Logo
- Primary logo (SVG)
- White variant
- Dark variant
- Favicon set

---

## 11. Folder Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── villas/
│   │   └── page.tsx
│   ├── dining/
│   │   └── page.tsx
│   ├── activities/
│   │   └── page.tsx
│   ├── spa/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── VillaPreview.tsx
│   │   ├── ActivityGrid.tsx
│   │   └── Quote.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Carousel.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   └── booking/
│       └── BookingWidget.tsx
├── lib/
│   ├── utils.ts
│   └── animations.ts
├── types/
│   └── index.ts
├── styles/
│   └── globals.css
└── public/
    ├── images/
    └── fonts/
```

---

## 12. Development Phases

### Phase 1: Foundation
- [ ] Project setup (Next.js, Tailwind, TypeScript)
- [ ] Design system (colors, typography, spacing)
- [ ] Base components (Button, Card, etc.)
- [ ] Layout components (Header, Footer)

### Phase 2: Homepage
- [ ] Hero section with slideshow
- [ ] Introduction section
- [ ] Villa preview carousel
- [ ] Activity grid
- [ ] Quote section

### Phase 3: Inner Pages
- [ ] Villas page with categories
- [ ] Dining page
- [ ] Activities page
- [ ] Spa page
- [ ] Contact page

### Phase 4: Polish
- [ ] Animations and transitions
- [ ] Mobile optimization
- [ ] Performance optimization
- [ ] SEO implementation

### Phase 5: Testing & Launch
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Performance audit
- [ ] Accessibility audit
- [ ] Deployment

---

## 13. Success Metrics

| Metric | Target |
|--------|--------|
| Page Load Time | < 3s |
| Bounce Rate | < 40% |
| Mobile Usability | 100% |
| Accessibility Score | > 90 |
| SEO Score | > 90 |

---

## 14. Reference Links

- **Design Inspiration**: https://www.velaaprivateisland.com/
- **Similar Sites**:
  - https://www.soneva.com/
  - https://www.aman.com/
  - https://www.fourseasons.com/

---

*Document Version: 1.0*
*Last Updated: 2026-01-12*
