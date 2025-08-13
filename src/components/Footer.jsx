import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Star Digital</h2>
          <p className="mt-3 text-sm">
            {/* TODO: Replace with your unique company tagline */}
            Crafting innovative digital solutions to help your business shine brighter.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-500">About</Link></li>
            <li><Link to="/services" className="hover:text-blue-500">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-blue-500">Portfolio</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Resources</h3>
          <ul className="space-y-2">
            <li><Link to="/blog" className="hover:text-blue-500">Blog</Link></li>
            <li><Link to="/pricing" className="hover:text-blue-500">Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-blue-500">Contact</Link></li>
            <li><a href="#" className="hover:text-blue-500">FAQ</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Newsletter</h3>
          <p className="text-sm mb-3">Get the latest updates and offers.</p>
          <form className="flex items-center" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md border dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-500 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t dark:border-gray-700 py-4 px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Star Digital. All rights reserved.</p>
        <div className="flex gap-4 mt-3 md:mt-0">
          {/* TODO: Replace '#' with your actual social media URLs */}
          <a href="#" className="hover:text-blue-500" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" className="hover:text-blue-500" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" className="hover:text-blue-500" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" className="hover:text-blue-500" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
     