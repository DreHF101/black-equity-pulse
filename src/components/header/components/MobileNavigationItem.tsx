
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getIcon } from "../utils/iconMapping";

interface NavigationItem {
  label: string;
  href: string;
  subItems?: NavigationItem[];
}

interface MobileNavigationItemProps {
  item: NavigationItem;
  expandedSections: Record<string, boolean>;
  onToggleSection: (label: string) => void;
  onCloseMenu: () => void;
}

const MobileNavigationItem = ({ 
  item, 
  expandedSections, 
  onToggleSection, 
  onCloseMenu 
}: MobileNavigationItemProps) => {
  return (
    <div className="py-2 border-b border-gray-100">
      <div className="flex justify-between items-center">
        <Link 
          to={item.href}
          className="font-medium text-lg block py-2 text-gray-900 hover:text-green-600"
          onClick={() => !item.subItems?.length && onCloseMenu()}
        >
          {item.label}
        </Link>
        
        {item.subItems && item.subItems.length > 0 && (
          <button 
            onClick={() => onToggleSection(item.label)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            {expandedSections[item.label] ? (
              <ChevronUp className="h-5 w-5 text-gray-500" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-500" />
            )}
          </button>
        )}
      </div>
      
      {item.subItems && item.subItems.length > 0 && expandedSections[item.label] && (
        <ul className="pl-2 mt-2 space-y-2 border-l border-gray-200">
          {item.subItems.map((subItem) => {
            const Icon = getIcon(subItem.label);
            return (
              <li key={subItem.label}>
                <Link 
                  to={subItem.href} 
                  className="flex items-center gap-3 py-2 text-gray-600 hover:text-green-600"
                  onClick={onCloseMenu}
                >
                  <Icon className="h-4 w-4" />
                  <span>{subItem.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default MobileNavigationItem;
