# Portfolio Website

A modern, responsive portfolio website built with React, Three.js, and Tailwind CSS. Features smooth animations, 3D elements, and mobile-friendly design.

## Features

- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **3D Hero Section**: Interactive Three.js animation in the hero section
- **Smooth Animations**: CSS and React-based animations throughout
- **Modern UI**: Clean, professional design with gradient backgrounds
- **Contact Form**: Functional contact form with validation
- **Google Maps Integration**: Embedded map in contact section
- **SEO Optimized**: Semantic HTML and proper meta tags
- **Accessibility**: WCAG compliant with proper ARIA labels

## Sections

1. **Hero**: 3D animated sphere with call-to-action
2. **About**: Personal introduction with statistics
3. **Projects**: Portfolio showcase with hover effects
4. **Skills**: Progress bars and technology badges
5. **Education**: Timeline format with certifications
6. **Contact**: Contact form and embedded map
7. **Footer**: Social links and navigation

## Technologies Used

- React 18
- Next.js 14
- Three.js / React Three Fiber
- Tailwind CSS
- TypeScript
- CSS3 Animations

## Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Personal Information
Update the following files with your information:
- `components/Hero.tsx` - Name and tagline
- `components/About.tsx` - Biography and statistics
- `components/Projects.tsx` - Your projects
- `components/Skills.tsx` - Your skills and technologies
- `components/Education.tsx` - Education and certifications
- `components/Contact.tsx` - Contact information

### Styling
- Modify `app/globals.css` for global styles
- Update Tailwind classes for color scheme
- Customize animations and transitions

### Images
Replace placeholder images with your actual images:
- Profile photo in About section
- Project screenshots in Projects section
- Update image paths accordingly

## Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure custom domain if needed

### Vercel
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
\`\`\`json
"scripts": {
  "deploy": "gh-pages -d out"
}
\`\`\`
3. Run: `npm run deploy`

## Performance Optimization

- Images are optimized with Next.js Image component
- Three.js scene is lightweight with minimal geometry
- CSS animations use transform and opacity for better performance
- Lazy loading implemented for sections below the fold

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

For questions or support, please contact [your-email@example.com]
