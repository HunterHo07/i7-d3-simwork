# 🛠 SimWork Development Guide

## Tech Stack Details

### Core Framework
- **Next.js 14**: App Router with TypeScript
- **React 18**: Latest features with concurrent rendering
- **TypeScript**: Full type safety across the codebase

### 3D/2.5D Engines
- **Three.js**: 3D rendering and scene management
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers and abstractions
- **Phaser 3**: 2D game engine for UI interactions

### Animation & Effects
- **GSAP**: High-performance animations
- **@gsap/react**: React integration for GSAP
- **ScrollTrigger**: Scroll-based animations
- **Framer Motion**: React animation library

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework
- **CSS Modules**: Component-scoped styling
- **Lucide React**: Modern icon library

## Project Architecture

### Directory Structure
```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── demo/              # Demo simulation page
│   ├── pitch-deck/        # Pitch deck page
│   ├── why-us/            # Why us page
│   ├── roadmap/           # Roadmap page
│   └── sign-up/           # Sign up page
├── components/            # Reusable UI components
│   ├── ui/               # Basic UI components
│   ├── layout/           # Layout components
│   ├── effects/          # Visual effects
│   └── forms/            # Form components
├── game/                 # Game engine components
│   ├── world/            # 2.5D world simulation
│   ├── characters/       # Player characters
│   ├── stations/         # Work stations
│   └── physics/          # Physics simulation
├── simulation/           # Core simulation logic
│   ├── office/           # Office environment
│   ├── tools/            # Embedded tools
│   ├── quests/           # Quest system
│   └── scoring/          # Performance tracking
├── styles/               # CSS modules
│   ├── components/       # Component styles
│   ├── pages/            # Page styles
│   └── effects/          # Effect styles
└── utils/                # Utilities
    ├── game/             # Game utilities
    ├── api/              # API helpers
    └── storage/          # Local storage
```

### Component Architecture

#### CSS-Only Components
All components use CSS modules instead of Tailwind classes:

```typescript
// ❌ Don't do this
<div className="bg-blue-500 p-4 rounded-lg">

// ✅ Do this
<div className={styles.container}>
```

#### Game Components
- **WorldRenderer**: Main 2.5D world container
- **CharacterController**: Player movement and interactions
- **StationManager**: Workstation logic and tools
- **QuestEngine**: Dynamic quest generation and tracking

#### Effect Components
- **ParallaxBackground**: Multi-layer scrolling backgrounds
- **ParticleSystem**: Visual effects and animations
- **UITransitions**: Smooth page transitions
- **LoadingScreen**: Immersive loading experiences

## Development Workflow

### 1. Setup Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run type checking
npm run type-check

# Run linting
npm run lint
```

### 2. Creating New Components
```bash
# Create component directory
mkdir src/components/[component-name]

# Create component files
touch src/components/[component-name]/index.tsx
touch src/components/[component-name]/styles.module.css
touch src/components/[component-name]/types.ts
```

### 3. Adding Game Features
```bash
# Create game feature
mkdir src/game/[feature-name]

# Add Three.js components
touch src/game/[feature-name]/Scene.tsx
touch src/game/[feature-name]/Objects.tsx
touch src/game/[feature-name]/Physics.tsx
```

### 4. Implementing Effects
```bash
# Create effect component
mkdir src/components/effects/[effect-name]

# Add GSAP animations
touch src/components/effects/[effect-name]/Animation.tsx
touch src/components/effects/[effect-name]/Timeline.ts
```

## Coding Standards

### TypeScript Guidelines
- Use strict type checking
- Define interfaces for all props
- Use generic types for reusable components
- Avoid `any` type usage

### React Best Practices
- Use functional components with hooks
- Implement proper error boundaries
- Optimize with React.memo when needed
- Use proper dependency arrays in useEffect

### Performance Optimization
- Lazy load heavy 3D components
- Implement proper asset loading
- Use Web Workers for heavy computations
- Optimize Three.js scenes with LOD

### Game Development
- Keep 60fps target for animations
- Implement proper asset management
- Use object pooling for particles
- Optimize render calls

## Testing Strategy

### Unit Tests
- Component rendering tests
- Game logic validation
- Utility function testing
- API integration tests

### Integration Tests
- Full page rendering
- Game simulation flows
- User interaction paths
- Performance benchmarks

### E2E Tests
- Complete user journeys
- Cross-browser compatibility
- Mobile responsiveness
- Accessibility compliance

## Deployment

### Build Process
```bash
# Production build
npm run build

# Start production server
npm start

# Export static files
npm run export
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_GAME_ASSETS_URL=
NEXT_PUBLIC_ANALYTICS_ID=
```

### Performance Monitoring
- Core Web Vitals tracking
- 3D rendering performance
- Memory usage monitoring
- User interaction analytics

## Troubleshooting

### Common Issues
1. **Three.js SSR Issues**: Use dynamic imports
2. **GSAP License**: Ensure proper licensing
3. **Memory Leaks**: Dispose Three.js objects
4. **Mobile Performance**: Optimize for lower-end devices

### Debug Tools
- React DevTools
- Three.js Inspector
- Performance Profiler
- Network Monitor

## Contributing

### Code Review Checklist
- [ ] TypeScript types are properly defined
- [ ] Components use CSS modules
- [ ] Game performance is optimized
- [ ] Tests are included
- [ ] Documentation is updated

### Git Workflow
1. Create feature branch
2. Implement changes
3. Add tests
4. Update documentation
5. Submit pull request

---

For questions or support, contact the development team.
