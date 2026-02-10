export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">Kitchen Cabinets</h3>
            <p className="text-gray-300">
              Premium custom kitchen cabinets for your home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-secondary transition-colors">About</a></li>
              <li><a href="#products" className="hover:text-secondary transition-colors">Products</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-secondary transition-colors">Portfolio</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">Connect</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="tel:5551234567" className="hover:text-secondary transition-colors">(555) 123-4567</a></li>
              <li><a href="mailto:info@kitchencabinets.com" className="hover:text-secondary transition-colors">info@kitchencabinets.com</a></li>
              <li className="flex gap-4 mt-4">
                <a href="#" className="hover:text-secondary transition-colors">Facebook</a>
                <a href="#" className="hover:text-secondary transition-colors">Instagram</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-gray-400">
            &copy; 2026 Kitchen Cabinets. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
