// src/components/Footer.jsx
import React from "react";
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Craft Connect</h3>
            <p>123 Main St, City, Country</p>
            <p>Email: contact@craftconnect.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul>
              <li><a href="#home" className="hover:text-secondary">Home</a></li>
              <li><a href="#services" className="hover:text-secondary">Services</a></li>
              <li><a href="#products" className="hover:text-secondary">Products</a></li>
              <li><a href="#careers" className="hover:text-secondary">Careers</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#twitter" className="hover:text-secondary">
                <FaTwitter size={24} />
              </a>
              <a href="#facebook" className="hover:text-secondary">
                <FaFacebook size={24} />
              </a>
              <a href="#instagram" className="hover:text-secondary">
                <FaInstagram size={24} />
              </a>
              <a href="#linkedin" className="hover:text-secondary">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <p>© 2023 Craft Connect. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;