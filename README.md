# DrawToEdit - AI-Powered Image Editing SaaS

A complete, modern SaaS website for DrawToEdit, an innovative AI-powered image editing platform that allows users to edit images by simply drawing their vision.

## 🎯 Live Pages

1. **Landing Page** ([index.html](index.html)) - Main marketing page
2. **Sign Up** ([signup.html](signup.html)) - User registration
3. **Login** ([login.html](login.html)) - User authentication
4. **Dashboard** ([dashboard.html](dashboard.html)) - User dashboard/app interface

## Features

### Design
- **Warm Pastel Color Palette**: Carefully selected colors including peach, coral, pink, and rose tones
- **Modern Typography**: Uses Plus Jakarta Sans for body text and Space Grotesk for display/headings
- **Responsive Layout**: Fully responsive design that works beautifully on all devices
- **Smooth Animations**: Engaging scroll animations, hover effects, and transitions

### Sections
1. **Hero Section**: Eye-catching introduction with clear value proposition and CTA
2. **Social Proof**: Displays trusted company logos
3. **Features**: Highlights 6 key features with custom icons
4. **How It Works**: 3-step process explanation
5. **Pricing**: Three pricing tiers (Starter, Professional, Enterprise) with monthly/annual toggle
6. **Testimonials**: Customer reviews with 5-star ratings
7. **FAQ**: Accordion-style frequently asked questions
8. **Final CTA**: Strong call-to-action before footer
9. **Footer**: Comprehensive footer with links and social media

### Interactive Features
- Mobile-responsive navigation with hamburger menu
- Pricing toggle (Monthly/Annual) with animated price changes
- FAQ accordion functionality
- Smooth scroll navigation
- Scroll-triggered animations
- Hover effects on cards and buttons
- Ripple effect on primary buttons
- Navbar scroll effects
- Testimonial card tilt effects

## Tech Stack

- **HTML5**: Semantic, accessible markup
- **CSS3**: Modern CSS with CSS Variables, Flexbox, and Grid
- **Vanilla JavaScript**: No dependencies, lightweight and fast
- **Google Fonts**: Plus Jakarta Sans & Space Grotesk

## Getting Started

### Prerequisites
- A modern web browser
- A local web server (optional, for development)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

For development with live reload:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js with http-server
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Project Structure

```
drawtoedit/
├── index.html          # Landing page (main)
├── signup.html         # Sign up page
├── login.html          # Login page
├── dashboard.html      # User dashboard
├── styles.css          # Complete styles for all pages
├── script.js           # Interactive features
└── README.md          # Project documentation
```

## 🚀 Pages Overview

### Landing Page (index.html)
Complete SaaS landing page with:
- Hero section with stats and demo card
- Social proof section
- 6 feature cards
- How it works (3 steps)
- Pricing (3 tiers: Free, Pro $19/mo, Team $49/mo)
- Testimonials
- FAQ accordion
- Final CTA
- Complete footer

### Sign Up Page (signup.html)
Professional signup with:
- Google & GitHub OAuth buttons
- Email/password registration form
- Terms & conditions checkbox
- Side panel with feature highlights
- Fully responsive design

### Login Page (login.html)
Clean login interface with:
- Social login options
- Email/password form
- Remember me checkbox
- Forgot password link
- Link to signup

### Dashboard (dashboard.html)
User dashboard featuring:
- Top navigation with user avatar
- Welcome section with stats
- 4 stat cards (projects, edits, time saved, success rate)
- Recent projects grid
- Quick actions cards
- All interactive with demo alerts

## Color Palette

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Peach | #FFB8AA | Accents, icons |
| Coral | #FF9A8B | Primary gradient start |
| Pink | #FF6A88 | Primary gradient end, CTAs |
| Rose | #FFE5E0 | Backgrounds, badges |
| Cream | #FFF5F3 | Light backgrounds |
| Apricot | #FFDBC5 | Secondary accents |

## Typography

- **Headings**: Space Grotesk (400, 500, 600, 700)
- **Body**: Plus Jakarta Sans (300, 400, 500, 600, 700, 800)
- **Base Font Size**: 16px
- **Line Height**: 1.6 for body text

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-peach: #FFB8AA;
    --color-coral: #FF9A8B;
    /* ... other colors */
}
```

### Modifying Content
All content is in `index.html`. Each section is clearly commented for easy editing.

### Adjusting Animations
Animation settings can be modified in the CSS variables:
```css
:root {
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

## Performance

- Minimal dependencies (no frameworks)
- Optimized CSS with modern features
- Intersection Observer for scroll animations
- Lazy loading support built-in
- Reduced motion support for accessibility

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Focus visible states
- Reduced motion media query support
- Color contrast ratios meet WCAG AA standards

## Future Enhancements

- [ ] Add actual product screenshots/mockups
- [ ] Integrate with backend API
- [ ] Add video demo player
- [ ] Implement email capture forms
- [ ] Add A/B testing capabilities
- [ ] Integrate analytics (Google Analytics, etc.)
- [ ] Add chatbot/live chat support
- [ ] Create blog section
- [ ] Add multi-language support

## AI Models Mentioned

The landing page references these AI models for image-to-image editing:
- **Nano Banana**: Fast, efficient AI model for quick edits
- **SeeDream**: Advanced AI model for high-quality transformations

## License

This project is created for DrawToEdit. All rights reserved.

## Credits

- Design & Development: Custom built for DrawToEdit
- Fonts: Google Fonts (Plus Jakarta Sans, Space Grotesk)
- Icons: Custom SVG icons

## Contact

For questions or feedback about this landing page, please contact the DrawToEdit team.

---

**Made with ❤️ for creators everywhere**
