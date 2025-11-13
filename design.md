# CashBack Z - Design Style Guide

## Design Philosophy

### Target Audience: Gen Z Digital Natives
- **Age Range**: 16-24 years old
- **Digital Behavior**: 9 hours daily screen time, 98% use YouTube, 84% use TikTok
- **Spending Habits**: 53% spend $20+ monthly on gaming, highly engaged with digital currencies
- **Visual Preferences**: Neon aesthetics, gradient designs, glassmorphism effects

### Visual Language
- **Aesthetic**: Cyberpunk-inspired with neon accents and futuristic elements
- **Mood**: Energetic, rewarding, technologically advanced
- **Personality**: Bold, confident, digitally sophisticated

## Color Palette

### Primary Colors
- **Electric Cyan**: #00F5FF (Primary brand color, high-energy accent)
- **Neon Pink**: #FF00FF (Secondary accent, rewards and achievements)
- **Cyber Green**: #00FF00 (Success states, cashback earned)

### Supporting Colors
- **Deep Space**: #0A0A0B (Primary background)
- **Dark Slate**: #1A1A1D (Card backgrounds)
- **Silver Chrome**: #C0C0C0 (Text and borders)
- **Warm White**: #F8F8FF (High contrast text)

### Gradient Combinations
- **Primary Gradient**: Electric Cyan → Neon Pink (45deg)
- **Success Gradient**: Cyber Green → Electric Cyan (135deg)
- **Premium Gradient**: Neon Pink → Purple (#8A2BE2) (90deg)

## Typography

### Primary Font: "Orbitron" (Display)
- **Usage**: Headings, brand elements, gaming UI
- **Characteristics**: Futuristic, geometric, tech-inspired
- **Weights**: Regular (400), Bold (700), Black (900)

### Secondary Font: "Inter" (Body)
- **Usage**: Body text, UI elements, data display
- **Characteristics**: Clean, readable, modern
- **Weights**: Regular (400), Medium (500), SemiBold (600)

### Accent Font: "JetBrains Mono" (Code)
- **Usage**: Numbers, stats, technical data
- **Characteristics**: Monospace, precise, developer-friendly

## Visual Effects

### Background Effects
- **Primary**: Animated aurora gradient flow with particle systems
- **Secondary**: Subtle geometric patterns with low opacity
- **Accent**: Pulsing neon grid overlays

### Interactive Elements
- **Hover States**: 3D tilt effects with neon glow expansion
- **Buttons**: Glassmorphism with animated borders
- **Cards**: Floating shadow with color-shifting edges

### Animation Library Usage
- **Anime.js**: Smooth property animations, stagger effects
- **PIXI.js**: Particle systems, visual FX
- **Shader-park**: Background gradient flows
- **Splitting.js**: Text reveal animations

## Layout & Composition

### Grid System
- **Base**: 12-column responsive grid
- **Breakpoints**: Mobile (320px), Tablet (768px), Desktop (1200px)
- **Spacing**: 8px base unit (8, 16, 24, 32, 48, 64px)

### Component Hierarchy
- **Hero Section**: Full viewport height with animated background
- **Dashboard Cards**: Equal height, responsive grid layout
- **Data Visualization**: Clean charts with neon accent colors
- **Navigation**: Fixed bottom bar with glassmorphism effect

## Interactive Design Patterns

### Dashboard Interface
- **Cashback Tracker**: Circular progress rings with animated fills
- **Category Cards**: Flip animations revealing offer details
- **Boost Timer**: Pulsing countdown with particle effects
- **Level Progression**: XP bars with gradient fills and glow effects

### Rewards Store
- **Gift Cards**: 3D card preview with hover tilt effects
- **Currency Display**: Real-time animated counters
- **Redemption Flow**: Multi-step modal with progress indicators

### Social Features
- **Leaderboards**: Animated list updates with smooth transitions
- **Achievement Notifications**: Slide-in cards with celebration effects
- **Referral System**: QR code generation with animated backgrounds

## Accessibility Considerations

### Color Contrast
- **Text on Dark**: Minimum 4.5:1 ratio (Warm White on Deep Space)
- **Neon Accents**: High contrast mode alternatives
- **Interactive States**: Clear focus indicators with 3px cyan outline

### Motion & Animation
- **Reduced Motion**: Respect user preferences with CSS media queries
- **Essential Animations**: Only use motion for feedback and state changes
- **Performance**: Optimize for 60fps on target devices

## Mobile Optimization

### Touch Interactions
- **Button Size**: Minimum 44px touch targets
- **Swipe Gestures**: Horizontal navigation between sections
- **Pull-to-Refresh**: Custom animation with brand colors

### Responsive Behavior
- **Content Priority**: Stack vertically on mobile, grid on desktop
- **Typography Scale**: Fluid scaling based on viewport size
- **Image Optimization**: WebP format with fallbacks