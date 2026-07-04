import React from 'react';
import CategoryLayout from '../components/CategoryLayout';

const Bed = () => {
  const items = [
    {
      link: "/bed/queen-size-bed",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
      title: "Queen Size Bed",
      description: "Pak Decores offers an extensive collection of queen size beds to suit any bedroom decor. We are the chief Queen Size Bed Manufacturers in Lahore. Our range of queen size beds includes a variety of styles and designs, from traditional to contemporary. We use only high-quality materials to ensure our beds are durable and long-lasting."
    },
    {
      link: "/bed/smart-bed",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
      title: "Smart Bed",
      description: "Pak Decores offers an innovative solution for a better night's sleep with their Smart Bed. We are the top-notch Smart Bed Manufacturers in Lahore. Our high-tech bed is designed to provide a personalized sleep experience, allowing users to customize their sleeping positions, adjust the firmness of the mattress, and even control the temperature of the bed."
    },
    {
      link: "/bed/multifunctional-bed",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
      title: "Multifunctional Bed",
      description: "Pak Decores introduces the ultimate multifunctional bed, designed to enhance your sleeping experience. We are the renowned Multifunctional Bed Manufacturers in Lahore. Our bed comes with an integrated storage system, providing ample space for your bedding essentials. Its adjustable headrest allows you to sit upright while watching TV or reading."
    }
  ];

  return <CategoryLayout title="Bed" items={items} />;
};

export default Bed;
