import React from 'react';
import CategoryLayout from '../components/CategoryLayout';

const SofaSet = () => {
  const items = [
    {
      link: "/sofa-set/living-room-sofa-set",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
      title: "Living Room Sofa Set",
      description: "A sofa set is frequently seen as the focal point of the living room, as well as an ideal location for spending quality time with one's family or entertaining guests. Pak Decores is a premium Living Room Sofa Sets Manufacturers in Lahore. Our sofa sets are the most significant component of home decor since they have the potential to offer the house furnishings a beautiful charm."
    },
    {
      link: "/sofa-set/modern-sofa-set",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
      title: "Modern Sofa Set",
      description: "The modern sofa sets by Pak Decores are the perfect combination of style and comfort. We are the premier Modern Sofa Sets Manufacturers in Lahore. Our sofa sets come with features like sleek and contemporary designs, soft and comfortable cushions, and sturdy and durable frames. We offer a range of colors, fabrics, and sizes to fit any space and match any decor. Our modern sofa sets are made with high-quality materials to ensure longevity and reliability."
    },
    {
      link: "/sofa-set/luxury-sofa-set",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
      title: "Luxury Sofa Set",
      description: "Luxurious sofa sets add to the beauty and grandeur of any home's interior decor. Pak Decores is one of the most prominent Luxury Sofa Set Manufacturers in Lahore. We offer a wide range of couch types and patterns at the most competitive pricing. The luxury couch that we offer our customers is commonly considered as high-end, opulent, and of the highest quality."
    }
  ];

  return <CategoryLayout title="Sofa Set" items={items} />;
};

export default SofaSet;
