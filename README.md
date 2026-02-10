# Kitchen Cabinets Business Website

A modern, single-page website for a kitchen cabinet business built with plain HTML and CSS. No frameworks, no build tools, no dependencies.

## Features

- **Fixed Navigation**: Menu stays visible on every section
- **Responsive Design**: 1-3 column layouts that work on mobile, tablet, and desktop
- **Smooth Scrolling**: Seamless navigation between sections
- **Professional Styling**: Modern design with consistent branding
- **Mobile-Friendly**: Hamburger menu for mobile devices
- **Zero Dependencies**: No npm, no Node.js, no build step

## Sections

- **Hero**: Eye-catching banner with call-to-action
- **About Us**: Company information and key features
- **Products**: Gallery of cabinet designs (3-column grid)
- **Services**: Services offered (3-column grid)
- **Portfolio**: Before & after project showcase (3-column grid)
- **Contact**: Quote request form and contact information
- **Footer**: Company info and quick links

## Getting Started

### Option 1: Open Directly

Simply double-click `index.html` in your file browser. The website will open in your default browser.

### Option 2: Use a Local Server (recommended)

Using Python (built into macOS/Linux):
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Using VS Code:
1. Install the "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"

### Option 3: Clone from GitHub

```bash
git clone <repository-url>
cd sawnova_website
```
Then open `index.html` in your browser.

## Project Structure

```
sawnova_website/
├── index.html        # Main HTML page (all sections)
├── css/
│   └── styles.css    # All styles (responsive included)
├── README.md         # This file
├── COPILOT_PROMPT.md # Original project prompt
└── .gitignore        # Git ignore rules
```

## Customization

### Update Company Information

Edit `index.html` directly:
- Search for "Kitchen Cabinets" to find the company name
- Update phone, email, address in the Contact section
- Modify products, services, and portfolio items
- Change social media links in the Footer

### Customize Colors

Edit the CSS variables at the top of `css/styles.css`:

```css
:root {
  --color-primary: #2d3436;    /* Dark grey - header, text */
  --color-secondary: #d4a574;  /* Gold - accents, buttons */
  --color-light: #f5f5f5;      /* Light grey - backgrounds */
}
```

Change these values to match your brand colors. All elements will update automatically.

### Add Images

Replace the placeholder divs with real images:
```html
<!-- Change this: -->
<div class="hero__image">Hero Image</div>

<!-- To this: -->
<img src="images/hero.jpg" alt="Beautiful kitchen" class="hero__image" />
```

Create an `images/` folder and add your photos there.

## Deployment

### GitHub Pages (Free)

1. Push your code to GitHub
2. Go to Settings → Pages
3. Set source to "main" branch
4. Your site is live at `https://username.github.io/sawnova_website/`

### Netlify (Free)

1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your project folder
3. Your site is live instantly

### Any Web Host

Upload `index.html` and the `css/` folder to your web host. No build step needed.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Grid, Flexbox, CSS Variables, Media Queries
- **Vanilla JavaScript**: Mobile menu toggle and form handling

## License

ISC
