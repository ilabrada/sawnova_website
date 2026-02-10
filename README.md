# Kitchen Cabinets Business Website

A modern, single-page website for a kitchen cabinet business built with React, Vite, and Tailwind CSS.

## Features

- **Fixed Navigation**: Menu stays available on every section
- **Responsive Design**: 1-3 column layouts that work on mobile, tablet, and desktop
- **Smooth Scrolling**: Seamless navigation between sections
- **Professional Styling**: Modern design with consistent branding
- **Mobile-Friendly**: Responsive hamburger menu for mobile devices

## Sections

- **Hero**: Eye-catching banner with call-to-action
- **About Us**: Company information and key features
- **Products**: Gallery of cabinet designs (3-column grid)
- **Services**: Services offered (3-column grid)
- **Portfolio**: Before & after project showcase (3-column grid)
- **Contact**: Quote request form and contact information
- **Footer**: Company info and quick links

## Prerequisites

Before you begin, make sure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

To verify you have Node.js and npm installed, run:
```bash
node --version
npm --version
```

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd sawnova_website
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- React
- React DOM
- Vite
- Tailwind CSS
- PostCSS & Autoprefixer

### 3. Start the Development Server

```bash
npm run dev
```

The website will automatically open in your browser at `http://localhost:3000`

You should see:
- A dark header with navigation menu
- Multiple sections with content
- Professional styling with gold accents
- Fully responsive layout

### 4. Stop the Development Server

Press `Ctrl+C` in your terminal to stop the development server.

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (with hot reload) |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |

## Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder. The build includes:
- Minified JavaScript and CSS
- Image optimization
- Code splitting

### Preview the Production Build

```bash
npm run preview
```

This starts a local server showing exactly what will be deployed.

## Project Structure

```
sawnova_website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx    # Fixed navigation menu with mobile support
│   │   ├── Hero.jsx          # Hero/Banner section
│   │   ├── About.jsx         # About Us section with features
│   │   ├── Products.jsx      # Products gallery (3-column responsive)
│   │   ├── Services.jsx      # Services section (3-column responsive)
│   │   ├── Portfolio.jsx     # Before/After portfolio (3-column responsive)
│   │   ├── Contact.jsx       # Contact form & information
│   │   └── Footer.jsx        # Footer with links
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles (Tailwind imports)
├── index.html                # HTML entry point
├── package.json              # Project dependencies & scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
└── README.md                 # This file
```

## Customization

### Update Company Information

Edit `src/components/` files to customize:
- **Navigation.jsx**: Change "Kitchen Cabinets" to your company name
- **Hero.jsx**: Update headline and CTA button text
- **About.jsx**: Replace company description and features
- **Products.jsx**: Add your cabinet designs and descriptions
- **Services.jsx**: List your specific services
- **Portfolio.jsx**: Add your project before/after photos
- **Contact.jsx**: Update phone, email, address, and hours
- **Footer.jsx**: Update social media links and company info

### Customize Colors

Edit `tailwind.config.js` to change brand colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#2d3436',    // Dark grey - header, text
      secondary: '#d4a574',  // Gold - accents, buttons
      light: '#f5f5f5',      // Light grey - backgrounds
    },
  },
},
```

Change these hex codes to match your brand colors.

### Add Images

1. Create an `src/assets/` folder
2. Add your images there
3. Import and use in components:

```javascript
import cabinetImage from '../assets/cabinet.jpg'

// In JSX:
<img src={cabinetImage} alt="Description" />
```

## Troubleshooting

### Styles Not Loading?

If the page appears unstyled (white page, no colors):

1. Clear browser cache: `Cmd+Shift+Delete` (Mac) or `Ctrl+Shift+Delete` (Windows)
2. Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
3. Restart dev server:
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

### Port Already in Use?

If port 3000 is already in use, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### Dependencies Issues?

Try deleting and reinstalling:

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Deployment Options

### Vercel (Recommended - Free & Easy)

1. Push your code to GitHub
2. Connect repository to [Vercel](https://vercel.com/)
3. Vercel automatically detects React + Vite
4. Deploy with one click

### Netlify

1. Build locally: `npm run build`
2. Go to [Netlify](https://netlify.com/)
3. Drag & drop the `dist/` folder
4. Your site is live!

### Traditional Hosting

1. Run `npm run build` to create `dist/` folder
2. Upload `dist/` folder contents to your web host
3. Set up to serve `index.html` for all routes

## Technologies Used

- **React** - UI library for building components
- **Vite** - Fast build tool and development server
- **Tailwind CSS v4** - Utility-first CSS framework
- **PostCSS** - CSS processing with autoprefixer
- **Node.js** - JavaScript runtime

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

- Optimize images before uploading (use tools like [TinyPNG](https://tinypng.com/))
- Use lazy loading for portfolio images
- Enable gzip compression on your hosting
- Consider using a CDN for images

## License

ISC

## Support

For issues or questions, create an issue in the GitHub repository.

## Version History

- **v1.0.0** (Feb 2026) - Initial release with all sections and responsive design
