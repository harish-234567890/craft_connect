import React from "react";
import Preloader from "./components/Preloader";
import HeroSection from "./components/HeroSection";
import PlatformOverview from "./components/PlatformOverview";
import ProductsAndSolutions from "./components/ProductsAndSolutions";
import SuccessStories from "./components/SuccessStories";
import CareerOpportunities from "./components/CareerOpportunities";
import NewsAndUpdates from "./components/NewsAndUpdates";
import Footer from "./components/Footer";
import DarkModeToggle from "./components/DarkModeToggle";

function App() {
  return (
    <Preloader>
      <div className="relative">
        <DarkModeToggle />
        <HeroSection />
        <PlatformOverview />
        <ProductsAndSolutions />
        <SuccessStories />
        <CareerOpportunities />
        <NewsAndUpdates />
        <Footer />
      </div>
    </Preloader>
  );
}

export default App;