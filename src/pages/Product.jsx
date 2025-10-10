import React from 'react';

const ProductList = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 49.99,
      description: "Noise-cancelling over-ear headphones with 20 hours of battery life.",
      category: "Electronics",
      image: "https://via.placeholder.com/200x200?text=Headphones",
      rating: 4.5,
      stock: 25,
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      price: 79.99,
      description: "Track your heart rate, steps, and workouts in real time.",
      category: "Wearables",
      image: "https://via.placeholder.com/200x200?text=Fitness+Watch",
      rating: 4.2,
      stock: 40,
    },
    {
      id: 3,
      name: "Laptop Stand Adjustable",
      price: 29.99,
      description: "Aluminum adjustable laptop stand with ventilation design.",
      category: "Accessories",
      image: "https://via.placeholder.com/200x200?text=Laptop+Stand",
      rating: 4.7,
      stock: 30,
    },
    {
      id: 4,
      name: "USB-C Hub 7-in-1",
      price: 39.99,
      description: "Expand your laptop with HDMI, USB, SD card and more.",
      category: "Accessories",
      image: "https://via.placeholder.com/200x200?text=USB-C+Hub",
      rating: 4.3,
      stock: 20,
    },
    {
      id: 5,
      name: "Gaming Mouse RGB",
      price: 25.99,
      description: "Ergonomic gaming mouse with adjustable DPI and lighting.",
      category: "Gaming",
      image: "https://via.placeholder.com/200x200?text=Gaming+Mouse",
      rating: 4.6,
      stock: 45,
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      price: 59.99,
      description: "Tactile mechanical keyboard with customizable RGB lights.",
      category: "Gaming",
      image: "https://via.placeholder.com/200x200?text=Keyboard",
      rating: 4.8,
      stock: 15,
    },
    {
      id: 7,
      name: "4K UHD Monitor 27\"",
      price: 249.99,
      description: "Crisp 4K display with HDMI and DisplayPort input.",
      category: "Electronics",
      image: "https://via.placeholder.com/200x200?text=4K+Monitor",
      rating: 4.4,
      stock: 10,
    },
    {
      id: 8,
      name: "Portable SSD 1TB",
      price: 119.99,
      description: "Fast external storage with USB 3.1 support.",
      category: "Storage",
      image: "https://via.placeholder.com/200x200?text=Portable+SSD",
      rating: 4.9,
      stock: 35,
    },
    {
      id: 9,
      name: "Smartphone Tripod Stand",
      price: 19.99,
      description: "Flexible tripod for smartphone photography and videos.",
      category: "Accessories",
      image: "https://via.placeholder.com/200x200?text=Tripod",
      rating: 4.1,
      stock: 50,
    },
    {
      id: 10,
      name: "Wireless Charging Pad",
      price: 21.99,
      description: "Qi-enabled charger for all wireless charging compatible phones.",
      category: "Chargers",
      image: "https://via.placeholder.com/200x200?text=Wireless+Charger",
      rating: 4.5,
      stock: 60,
    },
    {
      id: 11,
      name: "Bluetooth Speaker Waterproof",
      price: 34.99,
      description: "Portable speaker with deep bass and waterproof design.",
      category: "Audio",
      image: "https://via.placeholder.com/200x200?text=Bluetooth+Speaker",
      rating: 4.3,
      stock: 22,
    },
    {
      id: 12,
      name: "Smart Home Plug Wi-Fi",
      price: 14.99,
      description: "Control appliances remotely with this smart plug.",
      category: "Smart Home",
      image: "https://via.placeholder.com/200x200?text=Smart+Plug",
      rating: 4.2,
      stock: 100,
    },
    {
      id: 13,
      name: "Noise Cancelling Earbuds",
      price: 59.99,
      description: "In-ear earbuds with ANC and long battery life.",
      category: "Audio",
      image: "https://via.placeholder.com/200x200?text=Earbuds",
      rating: 4.6,
      stock: 70,
    },
    {
      id: 14,
      name: "1080p Webcam with Microphone",
      price: 45.99,
      description: "Perfect for video conferencing and streaming.",
      category: "Accessories",
      image: "https://via.placeholder.com/200x200?text=Webcam",
      rating: 4.0,
      stock: 18,
    },
    {
      id: 15,
      name: "Ergonomic Office Chair",
      price: 199.99,
      description: "Adjustable chair with lumbar support and breathable mesh.",
      category: "Furniture",
      image: "https://via.placeholder.com/200x200?text=Office+Chair",
      rating: 4.7,
      stock: 12,
    },
    {
      id: 16,
      name: "LED Desk Lamp",
      price: 32.99,
      description: "Touch control desk lamp with brightness and color settings.",
      category: "Lighting",
      image: "https://via.placeholder.com/200x200?text=Desk+Lamp",
      rating: 4.5,
      stock: 34,
    },
    {
      id: 17,
      name: "Dual Monitor Arm Mount",
      price: 69.99,
      description: "Free up desk space with adjustable dual arm mount.",
      category: "Furniture",
      image: "https://via.placeholder.com/200x200?text=Monitor+Mount",
      rating: 4.6,
      stock: 28,
    },
    {
      id: 18,
      name: "Smart Light Bulb RGB",
      price: 11.99,
      description: "Change colors and brightness with your phone or voice.",
      category: "Smart Home",
      image: "https://via.placeholder.com/200x200?text=Smart+Bulb",
      rating: 4.4,
      stock: 90,
    },
    {
      id: 19,
      name: "HDMI Cable 6ft",
      price: 8.99,
      description: "High-speed HDMI cable for 4K resolution devices.",
      category: "Cables",
      image: "https://via.placeholder.com/200x200?text=HDMI+Cable",
      rating: 4.8,
      stock: 150,
    },
    {
      id: 20,
      name: "Laptop Backpack Water Resistant",
      price: 49.99,
      description: "Fits 15.6” laptops, with USB charging port and compartments.",
      category: "Bags",
      image: "https://via.placeholder.com/200x200?text=Backpack",
      rating: 4.5,
      stock: 55,
    },
  ];

  return (
    <div className="p-6 font-sans">
      <h2 className="text-2xl font-bold mb-6 text-center mt-10">Product List</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white border border-gray-200 rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
            <img src={product.image} alt={product.name} className="w-full h-auto rounded mb-3" />
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-green-600 font-bold mb-1">${product.price.toFixed(2)}</p>
            <p className="text-sm text-gray-600 mb-2">{product.description}</p>
            <p className="text-sm">⭐ {product.rating}</p>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
