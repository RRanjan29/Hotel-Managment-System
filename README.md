# 🏨 Royal Palace Hotel - Management System

A responsive, fully functional Hotel Management System frontend built with vanilla HTML, CSS, and JavaScript (no frameworks required).

## 📋 Project Overview

This is a complete multi-page website for a hotel restaurant that allows users to:
- Browse the hotel's information
- View the complete menu with food items
- Add items to their order
- Manage their shopping cart
- Calculate bills with taxes and delivery charges
- Persist order data using localStorage

## 📁 Project Structure

```
projectttt/
├── index.html          # Home page with hero section
├── about.html          # About page with hotel information
├── menu.html           # Menu page with food items
├── order.html          # Order/Cart page with checkout
├── css/
│   └── style.css       # Main stylesheet (responsive design)
├── js/
│   └── script.js       # JavaScript for all functionality
└── images/             # Placeholder for images
```

## ✨ Features

### 1. **Responsive Design**
- Mobile-first approach
- Flexbox and CSS Grid layouts
- Fully responsive on all screen sizes (mobile, tablet, desktop)
- Smooth animations and transitions

### 2. **Multi-Page Navigation**
- Sticky navigation bar with active state indication
- Easy navigation between all pages
- Consistent header and footer across all pages

### 3. **Home Page**
- Attractive hero section with gradient overlay
- Welcome introduction section
- Featured signature dishes
- Call-to-action button to menu
- Card-based layout for services

### 4. **About Page**
- Hotel history and mission statement
- Vision and values
- Services offered (Fine Dining, Delivery, Catering, etc.)
- Why choose us section
- Contact information

### 5. **Menu Page**
- Dynamic menu grid with 12 food items
- Each item displays:
  - Emoji icon (placeholder for images)
  - Item name
  - Description
  - Price
  - "Add to Order" button
- Hover effects and smooth transitions
- Items are rendered dynamically by JavaScript

### 6. **Order Page**
- Displays all added items in a table format
- Real-time order management with:
  - Quantity increase/decrease buttons
  - Remove item functionality
  - Clear entire order option
- Order summary sidebar showing:
  - Total items count
  - Subtotal
  - Tax calculation (5%)
  - Delivery charges (₹50)
  - Grand total
- Empty state message with link to menu

### 7. **LocalStorage Integration**
- Orders persist across browser sessions
- Data survives page refreshes
- Clean JSON storage format
- Easy retrieval and modification

## 🎨 Design Features

### Color Scheme
- **Primary**: #2c3e50 (Dark Navy)
- **Secondary**: #e74c3c (Red)
- **Accent**: #f39c12 (Orange)
- **Light Gray**: #ecf0f1 (Background)
- **Text Dark**: #2c3e50
- **Text Light**: #7f8c8d

### Typography
- Modern, clean fonts using 'Segoe UI'
- Proper hierarchy with h1-h4 headings
- Readable line-height (1.6)
- Good contrast ratios for accessibility

### Animations
- Fade-in on page load
- Slide-down and slide-up effects for hero content
- Scale and translate transforms on hover
- Smooth transitions (0.3s ease)
- Notification toast animations

## 🚀 How to Use

### 1. **Opening the Project**
- Extract the project folder
- Open `index.html` in any modern web browser
- Or use a local server for better experience:
  ```bash
  # Using Python 3
  python -m http.server 8000
  
  # Using Python 2
  python -m SimpleHTTPServer 8000
  
  # Using Node.js (with http-server installed)
  npx http-server
  ```

### 2. **Navigating the Site**
- Use the top navigation bar to move between pages
- Click "Home" to return to the landing page
- Each page has a hero section for visual appeal

### 3. **Placing an Order**
- Go to the **Menu** page
- Click "Add to Order" on any item
- You'll see a green notification confirming the addition
- Go to the **Order** page to review
- Adjust quantities using +/- buttons
- Remove individual items or clear entire order
- Click "Checkout" to complete (shows total amount)

### 4. **Order Persistence**
- Your order is automatically saved in browser's localStorage
- Close the browser and reopen - your order will still be there
- Clear order data by clicking "Clear Order" button

## 💾 LocalStorage Structure

Orders are stored as JSON with this structure:
```json
{
  "item-id": {
    "name": "Item Name",
    "price": 299,
    "quantity": 2
  },
  "another-item": {
    "name": "Another Item",
    "price": 349,
    "quantity": 1
  }
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

All pages are optimized for all device sizes with:
- Adjusted font sizes
- Flexible grid layouts
- Touch-friendly buttons
- Mobile-first navigation

## 🛠️ Technologies Used

- **HTML5**: Semantic markup, proper document structure
- **CSS3**: Flexbox, Grid, Animations, Media Queries
- **Vanilla JavaScript**: 
  - DOM Manipulation
  - Event Handling
  - localStorage API
  - Dynamic HTML generation

## 📚 JavaScript Functions

### Order Management
- `addToOrder(itemId, itemName, itemPrice)` - Add item to cart
- `removeFromOrder(itemId)` - Remove specific item
- `updateQuantity(itemId, newQuantity)` - Change item quantity
- `clearOrder()` - Clear all items with confirmation
- `calculateTotal()` - Calculate order total
- `getItemCount()` - Get total number of items

### UI Functions
- `showNotification(message)` - Display toast notification
- `setActiveNav()` - Highlight current page in navigation
- `updateOrderPage()` - Refresh order page display
- `renderMenu()` - Generate menu items dynamically
- `checkout()` - Process checkout

### Storage Functions
- `getOrder()` - Retrieve order from localStorage
- `saveOrder(order)` - Save order to localStorage

## 🎯 Menu Items Included

1. Hyderabadi Biryani - ₹299
2. Butter Chicken - ₹349
3. Tandoori Chicken - ₹399
4. Paneer Tikka - ₹279
5. Dal Makhani - ₹249
6. Garlic Naan - ₹79
7. Samosa - ₹99
8. Gulab Jamun - ₹129
9. Mango Lassi - ₹99
10. Vegetable Biryani - ₹249
11. Palak Paneer - ₹289
12. Kheer (Rice Pudding) - ₹119

## 💡 Customization Tips

### Change Hotel Name
- Update `<h1>` in hero section (index.html)
- Update `<title>` tag in all HTML files

### Modify Colors
- Edit CSS variables in `:root` selector in `style.css`
- All colors are centralized for easy customization

### Add Real Images
- Replace emoji placeholders with actual image paths
- Update `.card-image` and `.menu-item-image` divs
- Store images in `images/` folder

### Update Menu Items
- Edit `menuItems` array in `script.js`
- Add/remove items and prices as needed

### Add New Pages
- Create new HTML file following the template
- Add navigation link to all pages
- Keep the same structure for consistency

## 🌐 Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: localStorage requires localStorage API support (available in all modern browsers).

## 📊 Calculation Details

Order summary includes:
- **Subtotal**: Sum of (price × quantity) for all items
- **Tax**: 5% of subtotal
- **Delivery Charge**: Fixed ₹50
- **Total**: Subtotal + Tax + Delivery

## 🔒 Data Privacy

- All data is stored locally in the browser (localStorage)
- No server communication or external API calls
- Orders are not sent anywhere
- User maintains complete data control

## 🐛 Troubleshooting

### Order not saving?
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Check browser console for errors (F12)

### Styling looks off?
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure all CSS files are linked correctly
- Check file paths are correct

### JavaScript not working?
- Verify script.js is linked in HTML files
- Open browser console (F12) to check for errors
- Ensure JavaScript is enabled

## 🎓 Learning Points

This project demonstrates:
- Semantic HTML structure
- Responsive CSS design (Flexbox/Grid)
- DOM manipulation with vanilla JavaScript
- Event handling and delegation
- LocalStorage API usage
- CSS animations and transitions
- Mobile-first design approach
- Clean code organization

## 📝 Notes

- This is a frontend-only project (no backend required)
- Perfect for learning or as a starting point
- Can be enhanced with a backend API for real orders
- No external dependencies or frameworks used

## 🚀 Future Enhancements

- Add search and filter functionality
- Implement user authentication
- Add payment gateway integration
- Create admin dashboard
- Add customer reviews and ratings
- Implement real-time order tracking
- Add multiple language support
- Create mobile app version

## 📄 License

Free to use and modify for educational purposes.

---

**Enjoy your Hotel Management System! 🎉**

For questions or issues, check the console (F12 → Console tab) for error messages.
