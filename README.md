# SmritiAI Marketing Website

A modern, premium, and animated marketing website for SmritiAI Ltd. Built with HTML, CSS, and Vanilla JS for high performance and easy deployment on GitHub Pages.

## Features
- **Modern Design**: Clean, trustworthy, and premium AI aesthetic.
- **Fully Animated**: Smooth entrance animations and micro-interactions.
- **Config-Driven**: Easily change pricing, contact info, and marketing copy in `config.js`.
- **Responsive**: Mobile-first design that works on all devices.
- **SEO Ready**: Optimized meta tags and semantic HTML.
- **GitHub Pages Ready**: Can be hosted for free with no backend required.

## Project Structure
```text
smritiAILtd/
├── index.html   # Main website structure
├── style.css    # Premium styling & animations
├── app.js       # Dynamic content injection & core logic
├── config.js    # Central configuration (EDIT THIS)
└── README.md    # Project documentation
```

## Local Setup
1. Clone or download the `smritiAILtd` folder.
2. Open `index.html` in any modern web browser.
3. To test with a local server (recommended), you can use the "Live Server" extension in VS Code or run:
   ```bash
   npx serve .
   ```

## Configuration
To update the website content, edit the `config.js` file. You can change:
- **Pricing Plans**: Add or remove plans, change features and prices.
- **Contact Info**: Update email, phone, and WhatsApp links.
- **Marketing Copy**: Modify the hero tagline and description.

```javascript
const CONFIG = {
    brand: {
        name: "SmritiAI",
        // ...
    },
    pricing: [
        // Update plans here
    ],
    // ...
};
```

## Deployment to GitHub Pages (for blmali)
1. Create a new repository on GitHub named `smritiai-website` at [https://github.com/new](https://github.com/new).
2. Run the following commands in your terminal inside the `smritiAILtd` folder:
   ```bash
   git remote add origin https://github.com/blmali/smritiai-website.git
   git push -u origin main
   ```
3. Go to **Settings** > **Pages** in your GitHub repository.
4. Under **Build and deployment**, select `Deploy from a branch`.
5. Choose `main` branch and `/ (root)` folder.
6. Click **Save**. Your site will be live at `https://blmali.github.io/smritiai-website/`.

## Customization
- **Colors**: Update the `--primary` variable in `style.css` to change the brand color.
- **Fonts**: The project uses 'Inter' and 'Outfit' from Google Fonts.
- **Icons**: Icons are powered by [Lucide](https://lucide.dev/).
