import React from 'react';
import CategoryLayout from '../components/CategoryLayout';

const SofaSet = () => {
  const items = [
    {
      link: "/sofa-set/living-room-sofa-set",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Living-Room-Sofa-Set-thumbs-350X350.webp",
      title: "Living Room Sofa Set",
      description: "A sofa set is frequently seen as the focal point of the living room, as well as an ideal location for spending quality time with one's family or entertaining guests. SKF Decor Pvt. Ltd. is a premium Living Room Sofa Sets Manufacturers in Delhi. Our sofa sets are the most significant component of home decor since they have the potential to offer the house furnishings a beautiful charm."
    },
    {
      link: "/sofa-set/modern-sofa-set",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Modern-Sofa-Set-thumbs-350X350.webp",
      title: "Modern Sofa Set",
      description: "The modern sofa sets by SKF Decor Pvt. Ltd. are the perfect combination of style and comfort. We are the premier Modern Sofa Sets Manufacturers in Delhi. Our sofa sets come with features like sleek and contemporary designs, soft and comfortable cushions, and sturdy and durable frames. We offer a range of colors, fabrics, and sizes to fit any space and match any decor. Our modern sofa sets are made with high-quality materials to ensure longevity and reliability."
    },
    {
      link: "/sofa-set/luxury-sofa-set",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Luxury-Sofa-Set-thumbs-350X350.webp",
      title: "Luxury Sofa Set",
      description: "Luxurious sofa sets add to the beauty and grandeur of any home's interior decor. SKF Decor Pvt. Ltd. is one of the most prominent Luxury Sofa Set Manufacturers in Delhi. We offer a wide range of couch types and patterns at the most competitive pricing. The luxury couch that we offer our customers is commonly considered as high-end, opulent, and of the highest quality."
    }
  ];

  return <CategoryLayout title="Sofa Set" items={items} />;
};

export default SofaSet;
