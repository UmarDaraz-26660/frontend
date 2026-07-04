import React from 'react';
import CategoryLayout from '../components/CategoryLayout';

const DiningTable = () => {
  const items = [
    {
      link: "/dining-table/dining-room-table",
      image: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&q=80",
      title: "Dining Room Table",
      description: "Pak Decores has a huge assortment of dining tables to enhance the style and efficiency of any dining space. We are the well-known Dining Room Table Manufacturers in Lahore. Our collection comprises modern, traditional, and contemporary designs made of high-quality materials such as wood, glass, and metal. With a variety of sizes and shapes available, you may discover the ideal dining table to meet your needs and preferences."
    },
    {
      link: "/dining-table/dining-table-set",
      image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=600&q=80",
      title: "Dining Table Set",
      description: "Pak Decores has a large selection of dining table sets that will enhance the style and efficiency of any dining space. We are one of the most well-known Dining Table Set Manufacturers in Lahore. Our collection includes designs that are modern, traditional, and contemporary and are made of high-quality materials like wood, glass, and metal."
    },
    {
      link: "/dining-table/round-dining-table",
      image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=600&q=80",
      title: "Round Dining Table",
      description: "A round dining table is thought to be the most flexible of all shapes. We are a well-known Round Dining Table Manufacturers in Lahore, and we have a broad collection of designs. Made with high-quality materials, this table is both stylish and sturdy. It's perfect for family dinners or hosting guests, with enough room to comfortably seat four to six people. The sleek and modern design of the table makes it a great addition to any home decor."
    }
  ];

  return <CategoryLayout title="Dining Table" items={items} />;
};

export default DiningTable;
