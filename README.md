# Professional Upwork Portfolio

A modern, professional portfolio website showcasing your development projects and skills for Upwork.

## Portfolio Contents

Your portfolio features 3 impressive projects:

### 1. **ThinkDiag2 Pro**
- Professional Vehicle Diagnostic Tool built with Electron, TypeScript, and React
- Demonstrates desktop application development and hardware integration
- Shows expertise in device communication and real-time data handling

### 2. **ECU G35 Project**  
- Production-ready TypeScript application
- Showcases modern development practices and code quality standards
- Demonstrates best practices with ESLint and Prettier integration

### 3. **Web Scraper with Selenium & BeautifulSoup**
- Advanced Python web scraper for dynamic content
- Shows proficiency in multiple technologies and complex problem-solving
- Includes features like scheduling and multi-browser support

## Files Included

- `index.html` - Main portfolio page
- `styles.css` - Complete styling with dark theme
- `script.js` - Interactive features and animations
- `README.md` - This file

## Customization

### 1. **Update Contact Information**
Edit `index.html` line 154-156:
```html
<a href="https://www.upwork.com" target="_blank" class="btn btn-primary">View on Upwork</a>
<a href="mailto:your.email@example.com" class="btn btn-secondary">Send Email</a>
```
Replace:
- `https://www.upwork.com` with your actual Upwork profile URL
- `your.email@example.com` with your email address

### 2. **Update Portfolio Metadata**
Edit `index.html` line 4 to customize the page title shown in browser tabs and search results

### 3. **Color Customization**
Edit `styles.css` lines 8-17 to change colors:
```css
:root {
    --primary-color: #0066cc;      /* Main accent color */
    --secondary-color: #00a86b;    /* Secondary accent */
    --dark-bg: #0f1419;            /* Background */
    --card-bg: #1a1f26;            /* Card background */
    --text-primary: #ffffff;       /* Main text */
    --text-secondary: #b0b0b0;     /* Secondary text */
}
```

### 4. **Add Project Links**
To add GitHub or live demo links to projects, modify the project cards in `index.html`:
```html
<div class="project-links">
    <a href="https://github.com/your-repo" target="_blank">GitHub</a>
    <a href="https://demo.example.com" target="_blank">Live Demo</a>
</div>
```

Then add CSS styling in `styles.css`:
```css
.project-links {
    margin-top: 1rem;
    display: flex;
    gap: 1rem;
}

.project-links a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.project-links a:hover {
    color: var(--secondary-color);
}
```

## How to Use

### Local Testing
1. Open `index.html` in your web browser
2. Test all navigation links and sections
3. Verify on both desktop and mobile devices

### Deploying to Upwork
1. **Host Online**
   - Use GitHub Pages (free)
   - Use Netlify (free)
   - Use Vercel (free)
   - Use any web hosting service

2. **Add to Upwork Profile**
   - Create a portfolio item in Upwork
   - Add URL to your hosted portfolio
   - Include screenshots of each section

3. **Alternative: Host on GitHub Pages**
   ```bash
   # Create GitHub repository
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git push -u origin main
   ```
   Then enable GitHub Pages in repository settings

## Features

✓ **Responsive Design** - Looks great on desktop, tablet, and mobile
✓ **Modern Styling** - Dark theme with gradient accents
✓ **Smooth Animations** - Fade-in effects and hover interactions
✓ **Skills Section** - Organized skill categories
✓ **Project Showcase** - Detailed project descriptions and features
✓ **SEO Ready** - Proper semantic HTML and metadata

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Performance

- Load time: < 1 second
- Optimized CSS and JavaScript
- No external dependencies (pure HTML/CSS/JS)
- Lightweight and fast

## Tips for Success on Upwork

1. **Keep it Updated** - Update your portfolio as you complete new projects
2. **Include GitHub Links** - Add links to your GitHub repositories
3. **Add Video Walkthrough** - Create a quick video tour of your portfolio
4. **Highlight Results** - Emphasize the business value of your projects
5. **Show Code Quality** - Link to well-documented, clean codebases
6. **Use Testimonials** - Add client testimonials if you have them

## Next Steps

1. Customize the email and Upwork links
2. Test the website in your browser
3. Add GitHub repository links to your projects
4. Deploy to GitHub Pages, Netlify, or your hosting provider
5. Add the portfolio URL to your Upwork profile
6. Consider adding a video walkthrough

Good luck with your Upwork applications! 🚀
