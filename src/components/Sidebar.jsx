import React from 'react';
import { FaYoutube, FaInstagram } from 'react-icons/fa';
import { Phone } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="int_infosidebar">
      <div className="siderbar_social">
        <ul>
          <li>
            <a href="https://www.youtube.com/channel/UCcIVW1yFZD7nJ9xFl5pDGWg" target="_blank" rel="noreferrer" title="Youtube">
              <FaYoutube size={16} />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/decorskf" target="_blank" rel="noreferrer" title="Instagram">
              <FaInstagram size={16} />
            </a>
          </li>
        </ul>
      </div>
      <div className="siderbar_contact">
        <a href="tel:+91-971-808-0807" title="Call Us">
          <Phone size={16} />
          Call +91-971-808-0807
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
