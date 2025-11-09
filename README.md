# Laundry Services Web App

A modern, responsive web application for booking laundry services with cart functionality and email confirmations.

## Features

- **Responsive Navigation Bar** with Home, Services, About Us, and Contact Us sections
- **Hero Section** with call-to-action button that smoothly scrolls to booking section
- **Service Overview** displaying achievements (15+ services, 240+ customers, 2+ years experience)
- **Interactive Booking System** with:
  - Service list with Add/Remove functionality
  - Dynamic shopping cart
  - Booking form with validation
  - Email confirmation via EmailJS

## Setup Instructions

### 1. EmailJS Configuration

To enable email functionality, you need to set up EmailJS:

1. **Create an EmailJS account** at [https://www.emailjs.com/](https://www.emailjs.com/)

2. **Create an Email Service**:
   - Go to Email Services in your dashboard
   - Add a new service (Gmail, Outlook, etc.)
   - Note your Service ID

3. **Create an Email Template**:
   - Go to Email Templates
   - Create a new template
   - Use these template variables:
     - `{{to_name}}` - Customer name
     - `{{to_email}}` - Customer email
     - `{{order_details}}` - Order details
     - `{{total_amount}}` - Total amount
     - `{{customer_phone}}` - Customer phone
   - Note your Template ID

4. **Get your Public Key**:
   - Go to Account > API Keys
   - Copy your Public Key

5. **Update the JavaScript file** (`script.js`):
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key (line 10)
   - Replace `YOUR_SERVICE_ID` with your Service ID (line 108)
   - Replace `YOUR_TEMPLATE_ID` with your Template ID (line 109)

### 2. Running the Application

Simply open `index.html` in a web browser. No build process or server required for basic functionality.

For EmailJS to work, you'll need to serve the files through a web server (not just file://). You can use:
- VS Code Live Server extension
- Python: `python -m http.server 8000`
- Node.js: `npx http-server`

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── script.js       # JavaScript functionality and EmailJS integration
└── README.md       # This file
```

## Usage

1. Navigate through the website using the navigation bar
2. Scroll to the Services section or click "Book a Service Today"
3. Add services to your cart using the "Add Items" button
4. Remove services using the "Remove Now" button
5. Fill in the booking form with your details
6. Click "Book Now" to submit your order
7. You'll receive an email confirmation with order details

## Customization

- **User Name**: Edit the `userName` span in `index.html` (line 25)
- **Services**: Modify the `services` array in `script.js` (lines 2-17)
- **Styling**: Customize colors, fonts, and layout in `styles.css`
- **Email Template**: Customize the email format in your EmailJS dashboard

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

