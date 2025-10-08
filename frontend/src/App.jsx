import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [currentPage, setCurrentPage] = useState('menu');
  const [orderData, setOrderData] = useState(null);

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleBackToMenu = () => {
    setCurrentPage('menu');
    setOrderData(null);
  };

  const handleOrderPlaced = (order) => {
    setOrderData(order);
    // Order placed successfully, could show order confirmation
    console.log('Order placed:', order);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        
        <main className="flex-1">
          {currentPage === 'menu' && (
            <MenuPage onCheckout={handleCheckout} />
          )}
          
          {currentPage === 'checkout' && (
            <CheckoutPage 
              onBack={handleBackToMenu}
              onOrderPlaced={handleOrderPlaced}
            />
          )}
        </main>
        
        <Footer />
        
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </CartProvider>
  );
}

export default App;
