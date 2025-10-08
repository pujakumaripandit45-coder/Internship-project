import React from 'react';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSummary = ({ onCheckout }) => {
  const { items, getTotalItems, getTotalPrice, clearCart, removeFromCart, updateQuantity } = useCart();

  if (getTotalItems() === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Your cart is empty</p>
        <p className="text-sm text-gray-400">Add some delicious dishes to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Your Order</h3>
        <button
          onClick={clearCart}
          className="text-sm text-red-600 hover:text-red-700 flex items-center space-x-1"
        >
          <Trash2 className="h-4 w-4" />
          <span>Clear All</span>
        </button>
      </div>

      <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex items-center space-x-3 py-2 border-b border-gray-100 last:border-b-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
            
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {item.name}
              </h4>
              <p className="text-sm text-gray-500">
                ₹{item.price.toFixed(2)} each
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <span className="text-xs text-gray-600">-</span>
              </button>
              
              <span className="w-8 text-center text-sm font-medium">
                {item.quantity}
              </span>
              
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-6 h-6 rounded-full bg-primary-100 hover:bg-primary-200 flex items-center justify-center"
              >
                <span className="text-xs text-primary-600">+</span>
              </button>
              
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-semibold text-gray-900">Total</span>
          <span className="text-xl font-bold text-primary-600">
            ₹{getTotalPrice().toFixed(2)}
          </span>
        </div>
        
        <button
          onClick={onCheckout}
          className="w-full btn-primary py-3 text-lg font-semibold"
        >
          Place Order ({getTotalItems()} items)
        </button>
      </div>
    </div>
  );
};

export default CartSummary;
