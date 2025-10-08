import React from 'react';
import DishCard from './DishCard';

const MenuSection = ({ title, dishes, category }) => {
  const filteredDishes = dishes.filter(dish => dish.category === category);

  if (filteredDishes.length === 0) {
    return null;
  }

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
        <div className="w-20 h-1 bg-primary-600 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDishes.map((dish) => (
          <DishCard key={dish._id} dish={dish} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
