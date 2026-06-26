# 3D Print Studio - E-Commerce Website

A modern, visually stunning e-commerce website for selling 3D printed products. Built with pure HTML, CSS, and JavaScript - no frameworks required!

## Features

### Design
- Modern dark theme with gradient accents
- Smooth animations and transitions
- Floating 3D printer animation in hero section
- Animated background with floating cubes
- Glass morphism effects
- Fully responsive design (mobile, tablet, desktop)

### Functionality
- **Product Catalog**: Browse products with filtering by category
- **Shopping Cart**: Add/remove items, adjust quantities, persistent storage
- **Quick View**: Modal preview of product details
- **Theme Toggle**: Switch between dark and light modes
- **Testimonial Slider**: Auto-rotating customer reviews
- **Newsletter Signup**: Email subscription form
- **Contact Form**: With file upload support for STL files
- **Stat Counters**: Animated number counters

### Sections
1. **Hero** - Eye-catching landing with 3D printer animation
2. **Categories** - Browse by product type
3. **Products** - Filterable product grid with cart functionality
4. **Services** - Custom design, printing, painting, bulk orders
5. **Gallery** - Portfolio showcase with hover effects
6. **Testimonials** - Customer reviews slider
7. **About** - Company information
8. **Newsletter** - Email subscription
9. **Contact** - Contact form with file upload
10. **Footer** - Links, social media, payment methods

## Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser.

### Option 2: Use a Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## File Structure

```
3dprint-store/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (2000+ lines)
├── js/
│   └── app.js          # JavaScript functionality
├── images/             # Image assets (add your product images here)
└── README.md           # This file
```

## Customization

### Adding Products
Edit the `products` array in `js/app.js`:

```javascript
{
    id: 13,
    name: "Your Product Name",
    category: "figurines", // figurines, home-decor, gadgets, jewelry
    price: 49.99,
    oldPrice: null, // or a number for sale items
    rating: 4.5,
    reviews: 50,
    badge: "new", // new, sale, featured, or null
    description: "Product description...",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    icon: "fa-cube" // Font Awesome icon class
}
```

### Changing Colors
Edit CSS variables in `css/style.css`:

```css
:root {
    --primary: #6366f1;
    --secondary: #ec4899;
    --accent: #06b6d4;
    /* ... */
}
```

### Adding Real Images
Replace the icon-based placeholders with actual images:

1. Add images to the `images/` folder
2. Update product data to include image paths
3. Modify the product card template in `app.js`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Poppins, Orbitron)

## Future Enhancements

- [ ] Backend integration (Node.js/Python)
- [ ] Payment processing (Stripe/PayPal)
- [ ] User authentication
- [ ] Product search functionality
- [ ] Product reviews system
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Order tracking

## License

MIT License - Feel free to use this template for your projects!

---

Made with ❤️ for 3D printing enthusiasts
