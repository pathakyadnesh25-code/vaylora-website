
VAYLORA — WEBSITE SETUP GUIDE
=============================

BRAND
-----
Name: VAYLORA
Tagline: WEAR YOUR WORLD.
Founder: Yadnesh R. Pathak

FILES
-----
index.html       Homepage
shop.html        Product catalogue
product.html     Product details
cart.html        Shopping bag
about.html       Brand story
contact.html     Customer enquiries
size-guide.html  Size guide
style.css        Website design and animations
script.js        Website functionality

GITHUB SETUP
------------
1. Open your GitHub repository.
2. Create each file in the repository root.
3. Paste the corresponding complete code.
4. Save and commit the changes to the main branch.
5. Open repository Settings.
6. Open Pages.
7. Select Deploy from a branch.
8. Select branch main and folder / (root).
9. Save and wait for deployment.
10. Open your published website URL.

IMPORTANT CONFIGURATION
----------------------
Open script.js.

Find:

whatsapp: "919999999999"

Replace it with your actual business WhatsApp number.
Use country code and number without + or spaces.

Example format:
91XXXXXXXXXX

PRODUCTS
--------
The products currently in script.js are demonstration products.

Before accepting real orders:
1. Replace product names.
2. Enter actual selling prices.
3. Replace product photographs.
4. Confirm product sizes and colours.
5. Confirm actual stock.
6. Verify garment measurements.
7. Test every product page.

CURRENT FUNCTIONALITY
---------------------
- Responsive homepage
- Product catalogue
- Category filters
- Product search
- Product sorting
- Product details
- Size selection
- Colour selection
- Quantity selection
- Shopping bag
- Browser local storage
- WhatsApp order enquiry
- Contact form to WhatsApp
- Scroll reveal animations
- Mobile navigation

CURRENT LIMITATIONS
-------------------
This is a front-end website.

It does not currently provide:
- Secure customer accounts
- Centralised inventory management
- Secure database orders
- Automatic stock reservation
- Online payment processing
- Payment verification
- Shipment tracking
- Admin dashboard

The WhatsApp order button opens a prepared message.
The customer must press Send in WhatsApp.

NEXT DEVELOPMENT STAGE
----------------------
Connect Supabase for:
- Product database
- Customer accounts
- Secure orders
- Inventory management
- Admin dashboard

Add a payment gateway and shipping integration
after the order and inventory backend is ready.

Do not publish sample product information as real stock.
Do not accept payments until the order and payment
verification process has been tested.
