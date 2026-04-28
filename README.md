# John Dutch Portfolio

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Performance Features

- **Code Splitting**: Route-based and component-based lazy loading
- **Optimized Bundles**: Manual chunk splitting for vendors, animations, and icons
- **Image Optimization**: Lazy loading for images with proper loading attributes
- **Font Optimization**: Preloaded Inter font with display swap
- **CSS Optimization**: Tailwind purging and performance-focused configuration
- **Error Boundaries**: Graceful error handling with user-friendly fallbacks
- **Loading States**: Smooth loading experiences with custom spinner

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your EmailJS credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Security

This project implements several security measures:
- Environment variables for sensitive API keys
- Input validation and sanitization
- Rate limiting on contact form
- Content Security Policy headers
- XSS protection

## Build

```bash
npm run build
```

## Performance

### Bundle Analysis
- **Main Vendor Chunk**: 240.95 KB (76.43 KB gzipped)
- **Framer Motion**: 130.13 KB (41.84 KB gzipped) - separate chunk
- **Component Chunks**: Individual components loaded on demand
- **CSS**: 26.21 KB (5.81 KB gzipped)

### Optimizations Applied
- Route-based code splitting
- Component lazy loading
- Image lazy loading
- Font preloading and optimization
- Console/debugger removal in production
- CSS purging and minification
