# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. This portfolio is designed to showcase your projects, skills, and contact information in a beautiful and professional manner.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth scrolling and animations
- 🎯 Interactive navigation with active link highlighting
- 💼 Project showcase section
- 🛠️ Skills and technologies display
- 📧 Contact form
- 🔗 Social media links

## Getting Started

### Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- A GitHub account (for hosting)

### Installation

1. Clone or download this repository
2. Customize the content in `index.html`:
   - Replace "Your Name" with your actual name
   - Update the about section with your information
   - Add your projects in the projects section
   - Update your skills
   - Add your contact information and social media links

3. Customize the styling in `styles.css` if desired:
   - Change color scheme in the `:root` variables
   - Adjust spacing, fonts, or other design elements

4. Test locally by opening `index.html` in your browser

## Deploying to GitHub Pages

### Method 1: Using GitHub Web Interface

1. Create a new repository on GitHub (e.g., `my-portfolio`)
2. Upload all files to the repository
3. Go to **Settings** → **Pages**
4. Under **Source**, select the branch (usually `main` or `master`)
5. Select the folder (usually `/root`)
6. Click **Save**
7. Your site will be available at `https://yourusername.github.io/my-portfolio/`

### Method 2: Using Git Command Line

1. Initialize git in your project folder:
   ```bash
   git init
   ```

2. Add all files:
   ```bash
   git add .
   ```

3. Commit the files:
   ```bash
   git commit -m "Initial commit: Portfolio website"
   ```

4. Add your GitHub repository as remote:
   ```bash
   git remote add origin https://github.com/yourusername/my-portfolio.git
   ```

5. Push to GitHub:
   ```bash
   git branch -M main
   git push -u origin main
   ```

6. Go to your repository on GitHub → **Settings** → **Pages**
7. Select the branch and folder, then save
8. Your site will be live in a few minutes!

## Customization Guide

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #6366f1;    /* Main brand color */
    --secondary-color: #8b5cf6;  /* Secondary color */
    --accent-color: #ec4899;      /* Accent color */
    /* ... */
}
```

### Adding Projects

In `index.html`, find the `.projects-grid` section and duplicate a `.project-card`:

```html
<div class="project-card">
    <div class="project-image">
        <div class="project-overlay">
            <a href="YOUR_LIVE_URL" class="project-link" target="_blank">
                <i class="fas fa-external-link-alt"></i>
            </a>
            <a href="YOUR_GITHUB_URL" class="project-link" target="_blank">
                <i class="fab fa-github"></i>
            </a>
        </div>
    </div>
    <div class="project-info">
        <h3>Your Project Title</h3>
        <p>Project description here...</p>
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
    </div>
</div>
```

### Updating Contact Information

Find the contact section in `index.html` and update:
- Email address
- Phone number
- Location
- Social media links

### Adding Your Photo

Replace the placeholder in the about section:

```html
<div class="about-image">
    <img src="path/to/your/photo.jpg" alt="Your Name" style="width: 300px; height: 300px; border-radius: 50%; object-fit: cover;">
</div>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements that could benefit others, pull requests are welcome!

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Made with ❤️ for showcasing your work

