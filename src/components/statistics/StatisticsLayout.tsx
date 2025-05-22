
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatisticsHeader from "@/components/StatisticsHeader";
import { ReactNode } from "react";

interface StatisticsLayoutProps {
  children: ReactNode;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const StatisticsLayout = ({ 
  children,
  activeCategory,
  onCategoryChange
}: StatisticsLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow px-4 md:px-8 py-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <StatisticsHeader 
            activeCategory={activeCategory}
            onCategoryChange={onCategoryChange}
          />
          
          {children}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default StatisticsLayout;
