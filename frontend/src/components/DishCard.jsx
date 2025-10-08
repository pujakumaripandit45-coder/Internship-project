import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const DishCard = ({ dish }) => {
  const { items, addToCart, updateQuantity } = useCart();
  
  const cartItem = items.find(item => item.id === dish._id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    addToCart({
      id: dish._id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      category: dish.category
    });
  };

  const handleIncrement = () => {
    if (quantity === 0) {
      handleAddToCart();
    } else {
      updateQuantity(dish._id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    updateQuantity(dish._id, quantity - 1);
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="aspect-w-16 aspect-h-12">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {dish.name}
        </h3>
        
        {dish.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {dish.description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary-600">
            ₹{dish.price.toFixed(2)}
          </span>
          
          <div className="flex items-center space-x-2">
            {quantity > 0 ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDecrement}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4 text-gray-600" />
                </button>
                
                <span className="w-8 text-center font-medium text-gray-900">
                  {quantity}
                </span>
                
                <button
                  onClick={handleIncrement}
                  className="w-8 h-8 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center transition-colors duration-200"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4 text-primary-600" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                className="btn-primary text-sm py-2 px-4"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
