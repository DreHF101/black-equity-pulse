
import { Link } from "react-router-dom";

const AuthHero = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-8">
      <div className="container mx-auto max-w-6xl text-center">
        <Link to="/" className="inline-block mb-8">
          <h1 className="text-3xl font-bold text-white hover:text-green-400 transition-colors">
            Black Equity Pulse
          </h1>
        </Link>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Join the Movement
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Become part of a revolutionary platform empowering Black communities through data-driven insights, 
          investment opportunities, and wealth-building resources.
        </p>
      </div>
    </section>
  );
};

export default AuthHero;
