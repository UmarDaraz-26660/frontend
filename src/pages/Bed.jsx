import React from 'react';
import CategoryLayout from '../components/CategoryLayout';

const Bed = () => {
  const items = [
    {
      link: "/bed/queen-size-bed",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Queen-Size-Bed-thumbs-350X350.webp",
      title: "Queen Size Bed",
      description: "SKF Decor Pvt. Ltd. offers an extensive collection of queen size beds to suit any bedroom decor. We are the chief Queen Size Bed Manufacturers in Delhi. Our range of queen size beds includes a variety of styles and designs, from traditional to contemporary. We use only high-quality materials to ensure our beds are durable and long-lasting."
    },
    {
      link: "/bed/smart-bed",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Smart-Bed-thumbs-350X350.webp",
      title: "Smart Bed",
      description: "SKF Decor Pvt. Ltd. offers an innovative solution for a better night's sleep with their Smart Bed. We are the top-notch Smart Bed Manufacturers in Delhi. Our high-tech bed is designed to provide a personalized sleep experience, allowing users to customize their sleeping positions, adjust the firmness of the mattress, and even control the temperature of the bed."
    },
    {
      link: "/bed/multifunctional-bed",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Multifunctional-Bed-thumbs-350X350.jpg",
      title: "Multifunctional Bed",
      description: "SKF Decor Pvt. Ltd. introduces the ultimate multifunctional bed, designed to enhance your sleeping experience. We are the renowned Multifunctional Bed Manufacturers in Delhi. Our bed comes with an integrated storage system, providing ample space for your bedding essentials. Its adjustable headrest allows you to sit upright while watching TV or reading."
    }
  ];

  return <CategoryLayout title="Bed" items={items} />;
};

export default Bed;
