
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-black text-white py-4 px-6 md:px-8 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <h1 className="text-xl md:text-2xl font-bold">Black Equity Pulse</h1>
        </Link>
        
        <nav>
          <ul className="flex items-center gap-4 md:gap-6">
            <li>
              <Link to="/" className="hover:text-gray-300 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-300 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Button className="bg-green-600 hover:bg-green-700" asChild>
                <Link to="/contribute">Contribute</Link>
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
