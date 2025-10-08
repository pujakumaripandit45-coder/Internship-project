# Restaurant Order Menu Website

A complete full-stack restaurant ordering system built with React (Vite) frontend and Node.js/Express/MongoDB backend.

## 🚀 Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Menu Categories**: Starters, Main Course, Noodles/Rice, and Desserts
- **Interactive Cart**: Add/remove items with quantity controls
- **Order Management**: Complete checkout process with customer information
- **Real-time Updates**: Live cart updates and order confirmation
- **Mobile Responsive**: Works perfectly on all device sizes
- **Toast Notifications**: User-friendly feedback messages

## 📁 Project Structure

```
restaurant-order-app/
├── backend/
│   ├── server.js              # Express server
│   ├── package.json           # Backend dependencies
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/
│   │   └── orderController.js # API controllers
│   ├── models/
│   │   ├── dishModel.js      # Dish schema
│   │   └── orderModel.js     # Order schema
│   ├── routes/
│   │   └── orderRoutes.js    # API routes
│   └── seedData.js           # Sample data seeder
├── frontend/
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.js    # Tailwind CSS config
│   ├── src/
│   │   ├── App.jsx           # Main app component
│   │   ├── main.jsx          # Entry point
│   │   ├── index.css         # Global styles
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React Context
│   │   └── services/         # API services
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **React Context** - State management
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### 1. Clone and Setup

```bash
# Navigate to the project directory
cd restaurant-order-app

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. The app will connect to `mongodb://localhost:27017/restaurant-menu`

#### Option B: MongoDB Atlas
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `backend/.env`

### 3. Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant-menu
NODE_ENV=development
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Seed the Database

```bash
cd backend
npm run seed
```

This will populate the database with sample menu items.

### 5. Start the Application

#### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```
Server will run on http://localhost:5000

#### Terminal 2 - Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:3000

## 📱 Usage

1. **Browse Menu**: View dishes organized by categories
2. **Add to Cart**: Click the "+" button or "Add to Cart" to add items
3. **Manage Cart**: Use +/- buttons to adjust quantities
4. **Checkout**: Click "Place Order" to proceed to checkout
5. **Complete Order**: Fill in customer details and confirm

## 🎨 Customization

### Adding New Dishes
1. Use the seeder script: `backend/seedData.js`
2. Add new dishes to the `sampleDishes` array
3. Run `npm run seed` to update the database

### Styling
- Modify `frontend/tailwind.config.js` for theme customization
- Update `frontend/src/index.css` for global styles
- Component-specific styles are in individual component files

### API Endpoints

#### Dishes
- `GET /api/dishes` - Get all available dishes

#### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status

## 🚀 Production Deployment

### Backend Deployment
1. Set production environment variables
2. Use PM2 for process management
3. Deploy to platforms like Heroku, DigitalOcean, or AWS

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or AWS S3

### Database
- Use MongoDB Atlas for production database
- Set up proper security and backup policies

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **CORS Issues**
   - Backend CORS is configured for localhost:3000
   - Update CORS settings for production domains

3. **API Connection Failed**
   - Verify backend server is running on port 5000
   - Check `VITE_API_URL` in frontend `.env`

4. **Build Errors**
   - Clear node_modules and reinstall dependencies
   - Check Node.js version compatibility

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Happy Ordering! 🍽️**
