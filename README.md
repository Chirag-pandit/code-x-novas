# Chillz - Premium Ice Cream Experience

A modern React + Vite + TypeScript application showcasing a premium ice cream brand with beautiful animations and responsive design.

## 🍦 Project Overview

This project is a modern, interactive ice cream website built with Vite, featuring:
- **4 Flavor Variants**: Evergreen, Chocolate, Strawberry, and Blueberry
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Design**: Mobile-first approach with perfect scaling
- **Interactive Elements**: Hover effects, flavor switching, and micro-interactions
- **Modern UI**: Clean typography, gradient backgrounds, and glass-morphism effects

## 📁 Folder Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (Radix UI)
│   ├── Header.tsx      # Navigation header with responsive design
│   ├── HeroSection.tsx # Main content area with animations
│   ├── FlavorSelector.tsx # Interactive flavor switching component
│   └── theme-provider.tsx # Theme context provider
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── styles/             # Global styles and Tailwind configuration
├── App.tsx             # Main app component
└── main.tsx            # App entry point
public/
└── images/             # Ice cream images and thumbnails
```

## 🚀 Setup and Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation Steps

1. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

2. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

### Build for Production

```bash
pnpm build
pnpm preview
```

## 🎨 Design Features

### Color Themes
- **Evergreen**: Green gradient (#4ade80 → #16a34a → #15803d)
- **Chocolate**: Brown gradient (#b45309 → #9a3412 → #92400e)
- **Strawberry**: Pink gradient (#f472b6 → #ec4899 → #c026d3)
- **Blueberry**: Blue gradient (#60a5fa → #3b82f6 → #2563eb)

### Typography
- **Primary Font**: Poppins (modern, clean)
- **Headings**: Dancing Script (elegant, cursive)
- **Body Text**: Regular weight with relaxed leading

### Animations
- **Page Transitions**: Smooth flavor switching with stagger effects
- **Hover States**: Scale and rotation transforms
- **Loading States**: Progressive reveal with delays
- **Floating Elements**: Subtle continuous animations

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Single column, bottom navigation)
- **Tablet**: 768px - 1024px (Adjusted spacing and sizing)
- **Desktop**: > 1024px (Full two-column layout)
- **Large Desktop**: > 1280px (Enhanced spacing and larger elements)

## 🛠 Technical Implementation

### Key Technologies
- **Vite 4**: Fast build tool and dev server
- **React 18**: Functional components with hooks
- **TypeScript**: Type safety and better developer experience
- **Framer Motion**: Advanced animations and transitions
- **Tailwind CSS v4**: Utility-first styling with custom theme
- **Radix UI**: Accessible UI components

### Performance Optimizations
- **Fast HMR**: Vite's lightning-fast hot module replacement
- **Code Splitting**: Automatic route-based splitting
- **Animation Performance**: GPU-accelerated transforms
- **Tree Shaking**: Unused code elimination

## 🎯 Component Architecture

### Header Component
- Responsive navigation with mobile overlay
- Dynamic styling based on current flavor
- Smooth hover transitions

### HeroSection Component
- Two-column layout (mobile stacks)
- Animated text reveals with stagger
- Image transitions with spring physics

### FlavorSelector Component
- Interactive thumbnail grid
- Active state management
- Smooth selection animations

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Drag and drop build folder
- **AWS Amplify**: Connect GitHub repository
- **Railway**: One-click deployment

## 🔧 Customization

### Adding New Flavors
1. Add flavor data to `flavorData` object in `HeroSection.tsx`
2. Add background gradient to `backgroundGradients` in `App.tsx`
3. Add thumbnail to `flavors` array in `FlavorSelector.tsx`
4. Add corresponding images to `public/images/`

### Modifying Animations
- Adjust timing in Framer Motion `transition` props
- Modify easing curves in animation configurations
- Update stagger delays in component mounting

### Styling Changes
- Update color variables in `src/styles/globals.css`
- Modify spacing using Tailwind classes
- Adjust responsive breakpoints in component styles

## 📄 License

This project is created for demonstration purposes. Please ensure you have proper licensing for any commercial use.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test responsiveness across devices
5. Submit a pull request

---

**Built with ❤️ using Vite, React, and Framer Motion**