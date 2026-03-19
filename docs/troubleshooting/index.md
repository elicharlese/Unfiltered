# Troubleshooting

This section addresses common issues you might encounter when using the Unfiltered Consulting application.

## Installation Issues

### Error: Node.js Version Mismatch

**Symptoms**: 
- `Error: Unsupported Node.js version`
- `node: command not found`

**Solution**:
1. Check your Node.js version:
   ```bash
   node --version
   ```

2. Install Node.js 18 or higher:
   - Download from https://nodejs.org/
   - Or use nvm (Node Version Manager):
     ```bash
     nvm install 18
     nvm use 18
     ```

### Error: Dependency Installation Failed

**Symptoms**:
- `pnpm install` fails with network errors
- `npm ERR!` or `Yarn Error` messages

**Solution**:
1. Clear npm cache:
   ```bash
   pnpm store prune
   ```

2. Try installing with a different registry:
   ```bash
   pnpm config set registry https://registry.npmmirror.com
   pnpm install
   ```

3. Check network connectivity:
   - Ensure you have a stable internet connection
   - Check if your network has restrictions (firewalls, proxies)

### Error: Permission Denied when Installing

**Symptoms**:
- `EACCES: permission denied`
- `EPERM: operation not permitted`

**Solution**:
1. Run the command with sudo (Linux/macOS):
   ```bash
   sudo pnpm install
   ```

2. Or change npm's default directory:
   - Follow instructions: https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally

## Development Server Issues

### Error: Port 3000 Already in Use

**Symptoms**:
- `Port 3000 is already in use`
- `Error: listen EADDRINUSE: address already in use :::3000`

**Solution**:
1. Find and kill the process using port 3000:
   - **Linux/macOS**:
     ```bash
     lsof -ti :3000 | xargs kill -9
     ```
   - **Windows**:
     ```bash
     netstat -ano | findstr :3000
     taskkill /PID <process-id> /F
     ```

2. Use a different port:
   ```bash
   pnpm dev -p 3001
   ```

### Error: Module Not Found

**Symptoms**:
- `Module not found: Can't resolve 'some-module'`
- `Error: Cannot find module`

**Solution**:
1. Reinstall dependencies:
   ```bash
   rm -rf node_modules
   rm pnpm-lock.yaml
   pnpm install
   ```

2. Check if the module is in `package.json`
3. Verify file paths in your imports

### Error: Hot Module Replacement (HMR) Not Working

**Symptoms**:
- Changes to files not reflecting in the browser
- Browser requires manual refresh

**Solution**:
1. Check if there are any compilation errors in the terminal
2. Try restarting the development server
3. Clear browser cache and hard reload
4. Check if you have any conflicting browser extensions

## Build Issues

### Error: Build Failed

**Symptoms**:
- `pnpm build` fails with compilation errors
- `TypeScript error: ...`
- `Module not found` errors during build

**Solution**:
1. Fix TypeScript errors:
   - Check terminal output for error details
   - Fix the specific errors in your code

2. Verify all dependencies are installed:
   ```bash
   pnpm install
   ```

3. Check for circular dependencies or invalid imports

### Error: Out of Memory during Build

**Symptoms**:
- `FATAL ERROR: Ineffective mark-compacts near heap limit`
- Build fails due to memory issues

**Solution**:
1. Increase Node.js memory limit:
   ```bash
   NODE_OPTIONS="--max-old-space-size=4096" pnpm build
   ```

2. If running on CI/CD, ensure the runner has enough memory

## Runtime Issues

### Error: API Requests Failing

**Symptoms**:
- API calls returning 404 or 500 errors
- Network errors in browser console

**Solution**:
1. Check API endpoint configuration:
   - Verify `NEXT_PUBLIC_API_URL` environment variable
   - Test API endpoints directly with tools like Postman or curl

2. Check CORS configuration
3. Verify API keys and authentication credentials

### Error: Images Not Loading

**Symptoms**:
- Broken images in the application
- `Image optimization error` in console

**Solution**:
1. Check image domains configuration in `next.config.js`:
   ```javascript
   images: {
     domains: ['localhost', 'api.unfiltered-consulting.com'],
   }
   ```

2. Verify image file paths and permissions
3. Check for broken links

### Error: Dark Mode Not Working

**Symptoms**:
- Dark mode toggle not working
- Colors not updating correctly

**Solution**:
1. Check theme context implementation (`src/contexts/ThemeContext.tsx`)
2. Verify dark mode styles in `src/app/globals.css`
3. Check if localStorage is working correctly

## Database Issues

### Error: Database Connection Failed

**Symptoms**:
- `Could not connect to the database`
- `connection refused` errors

**Solution**:
1. Check database credentials in environment variables
2. Verify the database server is running
3. Check network connectivity to the database server
4. Ensure the database exists

### Error: Query Failed

**Symptoms**:
- Database queries returning errors
- `relation "table_name" does not exist`

**Solution**:
1. Verify table and column names
2. Check if migrations have been run
3. Review the query syntax

## Performance Issues

### Slow Page Load Times

**Symptoms**:
- Pages taking too long to load
- High initial load time

**Solution**:
1. Optimize images:
   - Use Next.js Image component with proper sizing
   - Compress images before upload

2. Code splitting:
   - Use dynamic imports for large components
   - Remove unused dependencies

3. Caching:
   - Implement proper caching strategies
   - Use CDN for static assets

### High CPU Usage

**Symptoms**:
- Browser tab using high CPU
- Application feels sluggish

**Solution**:
1. Check for infinite loops or unnecessary re-renders
2. Optimize animations
3. Remove console logs from production code
4. Check memory leaks

## Browser Compatibility Issues

### Error: Application Not Working in Certain Browsers

**Symptoms**:
- Application fails to load or function in specific browsers
- JavaScript errors in browser console

**Solution**:
1. Check browser compatibility:
   - The application supports Chrome, Firefox, Safari, and Edge (latest versions)

2. Fix JavaScript compatibility issues:
   - Use Babel to transpile modern JavaScript
   - Check for browser-specific APIs

## Debugging Tips

### Using Browser DevTools

1. **Console**: Check for JavaScript errors
2. **Network**: Monitor API requests and responses
3. **Elements**: Inspect and modify DOM elements
4. **Performance**: Analyze page load times
5. **Application**: Check local storage, session storage, and cookies

### Debugging in VSCode

1. **Breakpoints**: Set breakpoints in your code
2. **Debug Console**: Run JavaScript commands
3. **Call Stack**: Analyze function execution
4. **Watch**: Monitor variables

### Logging

1. Use console logs for debugging:
   ```typescript
   console.log('Debug info:', variable)
   ```

2. For production, use a logging service like Sentry or LogRocket

## Getting Help

If you can't find a solution to your problem:

1. Check the [FAQs](../faqs/index.md) section
2. Search the issue tracker for similar problems
3. Create a new issue with:
   - Detailed description of the problem
   - Steps to reproduce
   - Error messages
   - Environment details (OS, browser, Node.js version)

4. Contact support:
   - Email: info@unfiltered-consulting.com
   - GitHub: https://github.com/elicharlese/unfiltered-consulting/issues
