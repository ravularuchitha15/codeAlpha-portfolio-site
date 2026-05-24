# Modern Personal Portfolio Website

A fully responsive, modern portfolio website built with HTML, CSS, and JavaScript. Featuring smooth animations, dark/light theme toggle, and all essential sections for a professional developer portfolio.

## 📁 Project Structure

```
portfolio site/
├── index.html          # Main HTML file with all sections
├── style.css           # All styling and responsive design
├── script.js           # JavaScript for interactivity and animations
├── images/             # Folder for project and profile images
│   ├── profile.jpg     # Your profile picture (recommended: 400x400px)
│   ├── about.jpg       # About section image (recommended: 400x300px)
│   ├── project1.jpg    # Project images (recommended: 300x200px)
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   ├── project5.jpg
│   └── project6.jpg
└── README.md           # This file
```

## ✨ Features

### 1. **Hero Section**
- Eye-catching introduction with name and role
- Typing animation for dynamic role display
- Multiple call-to-action buttons
- Floating icons with tech stack
- Smooth scroll indicator
- Animated background effects

### 2. **Navigation Bar**
- Fixed responsive navbar
- Smooth scrolling to sections
- Mobile-friendly hamburger menu
- Dark/light theme toggle
- Active link indicators
- Sticky navbar on scroll

### 3. **About Section**
- Personal introduction
- Education, experience, and focus highlights
- Clean card-style layout
- Profile image with hover effects

### 4. **Skills Section**
- 8 different skill categories
- Animated progress bars
- Icon representations for each skill
- Hover effects and transitions
- Responsive grid layout

### 5. **Projects Section**
- Project filtering (All, Web Apps, Mobile, Design)
- Project cards with images and descriptions
- Technologies used tags
- GitHub and Live Demo buttons
- Hover animations
- Smooth transitions

### 6. **Resume Section**
- Download resume button
- Resume preview card
- Experience and education display
- Professional layout

### 7. **Contact Section**
- Multiple contact methods (Email, Phone, Location)
- Contact form with validation
- Social media links (GitHub, LinkedIn, Twitter, Instagram, CodePen)
- Responsive design
- Form submission handling

### 8. **Additional Features**
- **Dark/Light Theme**: Toggle between themes with persistent storage
- **Back to Top Button**: Appears on scroll, smooth scroll to top
- **Footer**: Social links and copyright information
- **Animations**: Scroll reveal animations, typing animation, smooth transitions
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Performance**: Optimized for speed and smooth interactions
- **Accessibility**: Keyboard navigation support
- **Loading Animation**: Professional page load animation

## 🎨 Customization Guide

### 1. **Update Personal Information**

Open `index.html` and update:
- Your name: Change "John Doe" to your name
- Your role: Update the roles in the typing animation
- Email, phone, location in contact section
- Social media links (GitHub, LinkedIn, etc.)

### 2. **Add Your Images**

Replace the placeholder images in the `images/` folder:
- `profile.jpg` - Your profile picture (400x400px recommended)
- `about.jpg` - About section image (400x300px recommended)
- `project1.jpg` through `project6.jpg` - Your project screenshots (300x200px recommended)

**Note:** If images are missing, placeholders will automatically appear.

### 3. **Customize Colors**

Edit the CSS variables at the top of `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    --text-dark: #2d3748;
    --bg-light: #ffffff;
    /* ... more colors ... */
}
```

### 4. **Update Skills**

In `index.html`, modify the skills section to include your actual skills. Add/remove skill cards as needed.

### 5. **Add Your Projects**

Update the projects in the "Projects Section" with:
- Your project images
- Project titles and descriptions
- Technologies used
- GitHub repository links
- Live demo links (if available)
- Project category (web, mobile, design)

### 6. **Update Resume Link**

Replace the `#` in the download button with a link to your actual resume:
```html
<a href="path/to/your/resume.pdf" class="btn btn-primary">
```

## 🚀 How to Use

### 1. **Local Development**
- Simply open `index.html` in your browser
- No build process or server needed
- All features work offline

### 2. **Deploy Online**

#### Using GitHub Pages:
1. Create a GitHub repository
2. Push all files to the repository
3. Go to Settings → Pages
4. Select "Deploy from a branch"
5. Choose "main" branch and "root" folder
6. Your portfolio will be live at: `https://yourusername.github.io/portfolio-site`

#### Using Netlify:
1. Connect your GitHub repository
2. Set build command: (leave empty)
3. Deploy directory: (leave empty)
4. Your site will be deployed automatically

#### Using Other Hosting:
- Upload all files to your hosting provider
- Ensure the folder structure is maintained
- Your portfolio will be accessible at your domain

### 3. **Mobile Testing**
- Use Chrome DevTools (F12) to test responsive design
- Test on actual mobile devices
- Verify touch interactions work properly

## 🎯 Customization Examples

### Change Primary Color
Find `:root` in `style.css` and change:
```css
--primary-color: #667eea; /* Change this color */
```

### Add More Skills
In `index.html`, duplicate a skill-card div:
```html
<div class="skill-card">
    <div class="skill-icon">
        <i class="fab fa-your-icon"></i>
    </div>
    <h3>Your Skill</h3>
    <p>Skill description</p>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
</div>
```

### Modify Contact Form Submission
Edit the `setupContactForm()` function in `script.js` to add server-side integration or email service.

## 📱 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Technical Details

### HTML Features:
- Semantic HTML5
- Accessibility best practices
- Meta tags for responsive design
- Font Awesome icons integration

### CSS Features:
- CSS Grid and Flexbox
- CSS Variables for theming
- Media queries for responsiveness
- CSS animations and transitions
- Gradient backgrounds
- Box shadows and effects

### JavaScript Features:
- DOM manipulation
- Event listeners
- Intersection Observer API for scroll animations
- Local Storage for theme persistence
- Form validation
- Keyboard shortcuts support

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)
- [Font Awesome Icons](https://fontawesome.com/)

## 📝 Tips for Best Results

1. **Images**: Use high-quality, optimized images
2. **Content**: Keep descriptions concise and engaging
3. **Links**: Ensure all social media links are correct
4. **Testing**: Test on multiple devices and browsers
5. **Performance**: Optimize images to reduce load time
6. **SEO**: Add meta descriptions and keywords
7. **Branding**: Use consistent colors and fonts

## 🐛 Troubleshooting

### Images not appearing:
- Check image file paths
- Ensure images are in the `images/` folder
- Verify file names match exactly

### Styling issues:
- Clear browser cache (Ctrl+Shift+R)
- Check CSS file is linked correctly
- Verify CSS variables are set

### JavaScript not working:
- Open DevTools (F12) to check console for errors
- Verify script.js is linked correctly
- Check that all required elements exist in HTML

### Mobile menu not working:
- Ensure JavaScript is enabled
- Check viewport meta tag is present
- Test on actual mobile device

## 📄 License

Feel free to use this template for your personal portfolio. Modify and customize as needed.

## 🤝 Contributing

If you find any issues or have improvements, feel free to modify the code!

## 👨‍💻 Author

Created as a professional portfolio template for developers.

---

**Last Updated:** 2024

Enjoy your new portfolio website! 🎉
