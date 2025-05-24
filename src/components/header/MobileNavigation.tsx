
import { useState } from "react";
import { navigationItems } from "./navigationItems";
import MobileNavigationItem from "./components/MobileNavigationItem";
import MobileAuthButtons from "./components/MobileAuthButtons";
import LanguageSelector from "./LanguageSelector";

interface MobileNavigationProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const MobileNavigation = ({ isMenuOpen, setIsMenuOpen }: MobileNavigationProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  if (!isMenuOpen) return null;

  const toggleSection = (label: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="md:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full z-50">
      <div className="px-4 pt-2 pb-6 space-y-2">
        {navigationItems.map((item) => (
          <MobileNavigationItem
            key={item.label}
            item={item}
            expandedSections={expandedSections}
            onToggleSection={toggleSection}
            onCloseMenu={handleCloseMenu}
          />
        ))}
        
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-700">Language</span>
            <div className="bg-black rounded-md p-2">
              <LanguageSelector />
            </div>
          </div>
        </div>
        
        <MobileAuthButtons onCloseMenu={handleCloseMenu} />
      </div>
    </div>
  );
};

export default MobileNavigation;
