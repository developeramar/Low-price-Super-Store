import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { FeaturedProducts } from './components/FeaturedProducts';
import { WhyChooseUs } from './components/WhyChooseUs';
import { StoreGallery } from './components/StoreGallery';
import { AboutUs } from './components/AboutUs';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Products');

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFC] text-zinc-900 selection:bg-red-600 selection:text-white pb-14 lg:pb-0">
      {/* 3-Zone Sticky Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Modern Hero Section */}
        <Hero />

        {/* 2. Shop Categories */}
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />

        {/* 3. Featured Products & Brands */}
        <FeaturedProducts
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* 4. Why Choose Us */}
        <WhyChooseUs />

        {/* 5. Store Gallery with uploaded real photographs */}
        <StoreGallery />

        {/* 6. About Us & Google Rating Breakdown */}
        <AboutUs />

        {/* 7. Contact & Location with Google Maps integration */}
        <LocationContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Contact */}
      <MobileBottomBar />
    </div>
  );
}
