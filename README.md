# ShoppyGlobe – E-commerce Application

ShoppyGlobe is a React-based e-commerce application inspired by Amazon. It allows users to browse products, view product details, search for products, manage a shopping cart, and complete a dummy checkout process.

## Features

- **Product Listing:** Fetches and displays products from the DummyJSON API.
- **Product Details:** View detailed information about individual products.
- **Search Products:** Search and filter products by name.
- **Shopping Cart:** Add products, remove products, and update quantities.
- **Cart Persistence:** Shopping cart data is saved in local storage.
- **Checkout:** Enter customer details and review the order summary.
- **Order Confirmation:** Displays an order confirmation, clears the cart, and redirects to the home page.
- **Error Handling:** Displays appropriate messages for failed requests and invalid routes.
- **Responsive Design:** Supports desktop, tablet, and mobile screen sizes.
- **Performance Optimization:** Uses React lazy loading, Suspense, and lazy-loaded images.

## Technologies Used

- React
- Vite
- JavaScript
- Redux Toolkit
- React Redux
- React Router DOM
- HTML5
- CSS3
- PropTypes
- DummyJSON API

## API Used

Product data is fetched from:

https://dummyjson.com/products

Individual product details are fetched using:

https://dummyjson.com/products/{id}

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aswin-369/shoppyglobe.git
```

### 2. Navigate to the project directory

```bash
cd shoppyglobe
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 5. Build for production

```bash
npm run build
```

## Project Structure

```text
shoppyglobe/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CartItem.jsx
│   │   ├── Header.jsx
│   │   ├── ProductItem.jsx
│   │   └── ProductList.jsx
│   ├── hooks/
│   │   └── useFetchProducts.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetail.jsx
│   ├── redux/
│   │   ├── cartSlice.js
│   │   ├── searchSlice.js
│   │   └── store.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## GitHub Repository

**Repository:** https://github.com/aswin-369/shoppyglobe

## Notes

- This is a demonstration e-commerce application.
- Checkout is simulated; no real payment is processed.
- Product information is retrieved from the DummyJSON API.
