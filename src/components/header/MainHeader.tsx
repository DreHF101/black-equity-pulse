
import { useState } from "react";
import TopBar from "./TopBar";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";

const MainHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full relative">
      {/* Primary header with logo and action buttons */}
      <TopBar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
      
      {/* Secondary navigation header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto relative">
          <div className="hidden md:block">
            <DesktopNavigation />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileNavigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
    </header>
  );
};

export default MainHeader;
