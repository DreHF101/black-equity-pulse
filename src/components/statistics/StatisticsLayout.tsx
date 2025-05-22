
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReactNode } from "react";

interface StatisticsLayoutProps {
  children: ReactNode;
}

const StatisticsLayout = ({ children }: StatisticsLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow px-4 md:px-8 py-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          {children}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default StatisticsLayout;
