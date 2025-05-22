
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface InvestmentDetailHeaderProps {
  title: string;
  category: string;
  id: number;
}

const InvestmentDetailHeader = ({ title, category, id }: InvestmentDetailHeaderProps) => {
  return (
    <>
      <Link to="/investments" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Investments
      </Link>

      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <div className="flex items-center mb-6">
        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-2">
          {category}
        </span>
        <span className="text-gray-500 text-sm">ID: {id}</span>
      </div>
    </>
  );
};

export default InvestmentDetailHeader;
