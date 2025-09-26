# Deployment Guide

## Build Configuration

The Vite configuration has been updated to output the build files to a `build` directory instead of the default `dist` directory.

## Build Commands

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview the build locally
npm run preview
```

## Build Output

After running `npm run build`, the following files will be created in the `build` directory:

- `index.html` - Main HTML file
- `assets/` - CSS and JavaScript bundles
- Other static assets

## Deployment Platforms

### Render

- **Build Command**: `npm run build`
- **Publish Directory**: `build`
- **Node Version**: 18 or higher

### Vercel

- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Framework Preset**: Vite

### Netlify

- **Build Command**: `npm run build`
- **Publish Directory**: `build`

## Environment Variables

Make sure to set the following environment variables in your deployment platform:

- `VITE_API_URL` - Your backend API URL (e.g., `https://your-api.onrender.com/api`)

## Troubleshooting

### Build Directory Not Found

If you get "Publish directory build does not exist!" error:

1. Make sure you're running `npm run build` before deployment
2. Check that the `build` directory is created after the build
3. Verify the deployment platform is looking for the `build` directory

### API Connection Issues

1. Ensure `VITE_API_URL` is set correctly
2. Check that your backend API is running and accessible
3. Verify CORS settings on your backend

### Build Failures

1. Check for TypeScript/ESLint errors: `npm run lint`
2. Ensure all dependencies are installed: `npm install`
3. Clear node_modules and reinstall if needed: `rm -rf node_modules && npm install`
