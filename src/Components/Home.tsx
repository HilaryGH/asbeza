import { Link } from "react-router-dom";
import Navbar from "./Navbar";
 // put a hero image in your public folder

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-green-50 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center py-16 md:py-24">
          {/* Text */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-green-700 mb-4">
              Fresh Groceries <span className="text-orange-500">Delivered</span> to Your Door
            </h1>
            <p className="text-gray-700 mb-6 text-lg sm:text-xl">
              Get your favorite fruits, vegetables, and daily essentials quickly and easily with Asbeza.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-green-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-green-700 transition"
            >
              Start Shopping
            </Link>
          </div>

          {/* Image */}
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end">
            <img
              src="/asbeza logo.jpg"
              alt="Fresh groceries"
              className="w-full max-w-lg rounded-xl shadow-xl"
            />
          </div>
        </div>

        {/* Decorative Shapes */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-green-100 to-transparent pointer-events-none"></div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">Fresh Produce</h3>
          <p className="text-gray-600">Hand-picked fruits and vegetables delivered directly to you.</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">Fast Delivery</h3>
          <p className="text-gray-600">Get your groceries within hours with our reliable delivery service.</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-green-700 mb-2">Easy Ordering</h3>
          <p className="text-gray-600">Order online from the comfort of your home with our intuitive app.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
