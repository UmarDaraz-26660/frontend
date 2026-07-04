import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Sofa Set',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=499&h=499&q=80',
    path: '/sofa-set'
  },
  {
    name: 'Bed',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=499&h=499&q=80',
    path: '/bed'
  },
  {
    name: 'Dining Table',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=499&h=499&q=80',
    path: '/dining-table'
  },
  {
    name: 'Wooden Sofa Set',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=499&h=499&q=80',
    path: '/sofa-set'
  }
];

const CategoryGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category, index) => (
        <Link 
          to={category.path} 
          key={index}
          className="group block bg-gray-50 border border-gray-100 p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-center"
        >
          <div className="overflow-hidden mb-4 bg-white flex items-center justify-center aspect-square">
            <img 
              src={category.image} 
              alt={category.name} 
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="text-black text-lg font-bold uppercase transition-colors duration-300 group-hover:text-primary">
            {category.name}
          </h3>
        </Link>
      ))}
    </div>
  );
};

export default CategoryGrid;
