# Node MVC CRUD Product Supplier

This project is a website for CRUD operations on Suppliers and Products, built with Node.js, Express, MongoDB (Mongoose), and EJS views.

## Features

- Suppliers: name, address, phone
- Products: name, address, phone, supplier reference
- Bootstrap for UI
- Environment config via `.env`
- MVC architecture
- Swagger-ready for API documentation (optional)

## Getting Started

1. **Install dependencies**

   ```
   npm install
   ```
2. **Setup your MongoDB database**

   - Edit `.env` with your MongoDB URI
3. **Run the app**

   ```
   npm start
   ```

   Or, for development:

   ```
   npx nodemon app.js
   ```
4. **Visit**

   ```
   http://localhost:3000
   ```

## Directory Structure

```
node-mvc-crud-product-supplier/
├── models/          # Mongoose schemas
├── controllers/     # Business logic
├── routes/          # Express routes
├── views/           # EJS templates
├── public/          # Static files (CSS, JS)
├── app.js           # Entry point
├── .env             # Environment variables
└── README.md
```

## Notes

- Do **not** commit `.env` or `node_modules` (see `.gitignore`)
- You can add Swagger by integrating `swagger-jsdoc` and `swagger-ui-express`
