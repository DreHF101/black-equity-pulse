
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-6 md:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Black Equity Pulse</h3>
            <p className="text-gray-300">
              Empowering the Black community with data-driven insights for equity, investment, and economic empowerment.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/methodology" className="text-gray-300 hover:text-white transition-colors">Methodology</Link></li>
              <li><Link to="/sources" className="text-gray-300 hover:text-white transition-colors">Data Sources</Link></li>
              <li><Link to="/newsletter/archive" className="text-gray-300 hover:text-white transition-colors">Newsletter Archive</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/contribute" className="text-gray-300 hover:text-white transition-colors">Support Our Work</Link></li>
              <li><Link to="/newsletter" className="text-gray-300 hover:text-white transition-colors">Newsletter</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Black Equity Pulse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
