const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Dish = require('./models/dishModel');

// Load environment variables
dotenv.config();

const sampleDishes = [
  // Starters
  {
    name: "Samosa",
    category: "starters",
    price: 150,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/978b64fa-ccbf-5f05-864a-f7a589309edb/b9f6abdf-58c0-516f-af69-e231728eb14a.jpg",
    description: "Crispy pastry filled with spiced potatoes and peas, served with chutney."
  },
  {
    name: "Paneer Tikka",
    category: "starters",
    price: 350,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
    description: "Cubes of paneer marinated in spices and grilled in a tandoor."
  },
  {
    name: "Aloo Tikki Chaat",
    category: "starters",
    price: 200,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/29c963b3-af5c-5d26-93e3-7d1799f0b51c/2b7fc2bd-c458-59da-a774-a2773d79e66d.jpg",
    description: "Spiced potato patties with yogurt, tamarind, and mint chutney."
  },
  {
    name: "Chicken 65",
    category: "starters",
    price: 400,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/9b26144a-e5a4-5302-8d21-334d3692fca7/19224aba-9d47-5c9d-b28b-9cf9a1d53f5f.jpg",
    description: "Spicy, deep-fried chicken chunks originating from Chennai."
  },

  // Main Course
  {
    name: "Butter Chicken (Murgh Makhani)",
    category: "main-course",
    price: 550,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&h=300&fit=crop",
    description: "Grilled chicken in a smooth, buttery, and creamy tomato gravy."
  },
  {
    name: "Palak Paneer",
    category: "main-course",
    price: 450,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/96f6f0b5-5331-5630-9e2c-ff4a9265e8e5/44cb316c-657f-50b2-988f-ac5bcad7788d.jpg",
    description: "Soft paneer cubes cooked in a smooth spinach curry."
  },
  {
    name: "Dal Makhani",
    category: "main-course",
    price: 420,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/3a3fc4f3-9a63-502e-ac05-ac71ae26b6d4/0387af16-f5b8-54a9-bf87-45cc2851e14a.jpg",
    description: "Black lentils and red kidney beans in a rich, creamy sauce."
  },
  {
    name: "Rogan Josh",
    category: "main-course",
    price: 650,
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop",
    description: "Aromatic curried lamb dish of Persian or Kashmiri origin."
  },

  // Rice
  {
    name: "Chicken Biryani",
    category: "noodles-rice",
    price: 480,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop",
    description: "Layered basmati rice and chicken curry, cooked with fragrant spices."
  },
  {
    name: "Vegetable Pulao",
    category: "noodles-rice",
    price: 350,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/4ff4431e-2a28-578a-9026-3d3cd68758eb/3b18d076-886c-5a82-8a33-d86f3843aa4c.jpg",
    description: "Aromatic rice pilaf with mixed vegetables and mild spices."
  },
  {
    name: "Jeera Rice",
    category: "noodles-rice",
    price: 250,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/84a7b057-4d01-5e51-8cc1-9a3eb9821fd6/c5ce1bf8-4377-59f2-be17-a3628a159858.jpg", // Re-using pulao image as it's visually similar
    description: "Basmati rice flavored with cumin seeds and whole spices."
  },
  {
    name: "Lemon Rice",
    category: "noodles-rice",
    price: 280,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/cba6236b-b8a5-5c7f-9f34-0267f21f4f76/1422795f-779e-52a3-92a0-d83a3702112f.jpg",
    description: "Tangy and flavorful rice tempered with lemon juice, mustard seeds, and curry leaves."
  },

  // Dessert
  {
    name: "Gulab Jamun",
    category: "dessert",
    price: 180,
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/0fd4f909-b585-5132-920c-e7602babfb15/f87dd93b-baf7-5141-8cde-66a6178708a5.jpg",
    description: "Soft, spongy milk-solid balls soaked in a light sugar syrup."
  },
  {
    name: "Rasmalai",
    category: "dessert",
    price: 220,
    image: "https://eatsbyramya.com/wp-content/uploads/2024/10/rasmalai_can_recipe.jpg",
    description: "Cottage cheese dumplings soaked in sweetened, thickened milk."
  },
  {
    name: "Jalebi",
    category: "dessert",
    price: 160,
    image: "https://i0.wp.com/dishesandflavors.com/wp-content/uploads/2020/07/Jalebi.jpg?fit=4216%2C3162&ssl=1",
    description: "Crispy, spiral-shaped sweet made from deep-fried flour batter soaked in syrup."
  },
  {
    name: "Kheer",
    category: "dessert",
    price: 200,
    image: "https://th.bing.com/th/id/OIP.VbU5j5d5MUX7Prg53CVFtAHaLH?w=115&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
    description: "A creamy and aromatic Indian rice pudding made with milk, rice, and sugar."
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-menu');
    console.log('Connected to MongoDB');

    // Clear existing dishes
    await Dish.deleteMany({});
    console.log('Cleared existing dishes');

    // Insert sample dishes
    const insertedDishes = await Dish.insertMany(sampleDishes);
    console.log(`Inserted ${insertedDishes.length} dishes`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
