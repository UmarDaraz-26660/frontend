import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Sofa Set',
    image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Sofa-Set-thumbs-499X499.jpg',
    path: '/sofa-set'
  },
  {
    name: 'Bed',
    image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Bed-thumbs-499X499.jpg',
    path: '/bed'
  },
  {
    name: 'Dining Table',
    image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Dining-Table-thumbs-499X499.jpg',
    path: '/dining-table'
  },
  {
    name: 'Wooden Sofa Set',
    image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Wooden-Sofa-Set-thumbs-499X499.jpg',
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
