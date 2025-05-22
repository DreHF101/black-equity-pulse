
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface InvestmentDetailHeaderProps {
  title: string;
  category: string;
  id: number;
}

const InvestmentDetailHeader = ({ title, category, id }: InvestmentDetailHeaderProps) => {
  // Define category colors based on the category name
  const getCategoryColor = (category: string) => {
    switch(category.toLowerCase()) {
      case 'tech':
        return 'bg-blue-100 text-blue-800';
      case 'real estate':
        return 'bg-green-100 text-green-800';
      case 'business':
        return 'bg-purple-100 text-purple-800';
      case 'education':
        return 'bg-amber-100 text-amber-800';
      case 'health':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const categoryColorClass = getCategoryColor(category);

  return (
    <>
      <Link to="/investments" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Investments
      </Link>

      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <div className="flex items-center mb-6">
        <span className={`${categoryColorClass} text-xs font-medium px-2.5 py-0.5 rounded-full mr-2`}>
          {category}
        </span>
        <span className="text-gray-500 text-sm">ID: {id}</span>
      </div>
    </>
  );
};

export default InvestmentDetailHeader;
