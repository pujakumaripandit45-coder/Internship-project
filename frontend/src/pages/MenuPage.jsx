import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import MenuSection from '../components/MenuSection';
import CartSummary from '../components/CartSummary';
import { dishAPI } from '../services/api';
import toast from 'react-hot-toast';

const MenuPage = ({ onCheckout }) => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setLoading(true);
        const response = await dishAPI.getDishes();
        setDishes(response.data);
      } catch (err) {
        setError(err.message);
        toast.error('Failed to load menu items');
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading delicious menu items...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load menu items</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Menu Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Our Delicious Menu
              </h1>
              <p className="text-lg text-gray-600">
                Discover our carefully crafted dishes made with the finest ingredients
              </p>
            </div>

            {/* Menu Sections */}
            <div className="space-y-12">
              <MenuSection
                title="Starters"
                dishes={dishes}
                category="starters"
              />
              
              <MenuSection
                title="Main Course"
                dishes={dishes}
                category="main-course"
              />
              
              <MenuSection
                title="Noodles & Rice"
                dishes={dishes}
                category="noodles-rice"
              />
              
              <MenuSection
                title="Desserts"
                dishes={dishes}
                category="dessert"
              />
            </div>
          </div>

          {/* Cart Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CartSummary onCheckout={onCheckout} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
