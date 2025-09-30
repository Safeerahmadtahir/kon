import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-vintage-beige/90 backdrop-blur-sm border-b border-vintage-golden/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-vintage-darkBrown hover:text-vintage-brown transition-colors duration-300">
            Vintage
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className="text-vintage-darkBrown hover:text-vintage-brown transition-colors duration-300 font-medium"
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="text-vintage-darkBrown hover:text-vintage-brown transition-colors duration-300 font-medium"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="text-vintage-darkBrown hover:text-vintage-brown transition-colors duration-300 font-medium"
            >
              Contact
            </Link>
          </div>

          <div className="md:hidden">
            <button className="text-vintage-darkBrown hover:text-vintage-brown transition-colors duration-300">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;