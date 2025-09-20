require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const supplierNames = [
  'Alpha Supplies', 'Beta Warehouse', 'Gamma Traders', 'Delta Distributors', 'Epsilon Enterprises'
];
const addresses = [
  '123 Main St', '456 Elm St', '789 Oak Ave', '321 Maple Dr', '654 Pine Ln'
];
const phones = [
  '111-222-3333', '222-333-4444', '333-444-5555', '444-555-6666', '555-666-7777'
];

const productNames = [
  'Paper', 'Ink', 'Stapler', 'Notebook', 'Envelope', 'Printer', 'Marker', 'Folder'
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function seed() {
  await Supplier.deleteMany({});
  await Product.deleteMany({});

  const suppliers = [];
  for (let i = 0; i < supplierNames.length; i++) {
    suppliers.push(await Supplier.create({
      name: supplierNames[i],
      address: random(addresses),
      phone: random(phones)
    }));
  }

  for (let i = 0; i < 20; i++) {
    await Product.create({
      name: random(productNames),
      address: random(addresses),
      phone: random(phones),
      supplierId: random(suppliers)._id
    });
  }

  console.log('Database seeded with suppliers and products!');
  mongoose.disconnect();
}

seed();