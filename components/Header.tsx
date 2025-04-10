import Link from 'next/link';

const Header = () => {
  return (
    <header className="w-full py-4 border-b border-[#486284]/80 bg-white">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-[32px] font-semibold text-[#1A202C] tracking-tight font-[family-name:var(--font-plus-jakarta-sans)]">
          Logo
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 font-[family-name:var(--font-plus-jakarta-sans)]">
          <Link href="/" className="font-semibold text-[16px] text-[#1A202C]">
            Home
          </Link>
          <Link href="/how-it-works" className="font-medium text-[16px] text-[#486284] opacity-90">
            How it Work
          </Link>
          <Link href="/rental-details" className="font-medium text-[16px] text-[#486284] opacity-90">
            Rental Detals
          </Link>
          <Link href="/why-choose-us" className="font-medium text-[16px] text-[#486284] opacity-90">
            Why Choose Us
          </Link>
          <Link href="/testimonial" className="font-medium text-[16px] text-[#486284] opacity-90">
            Testimonial
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-5 font-[family-name:var(--font-plus-jakarta-sans)]">
          <Link href="/register" className="font-medium text-[16px] text-[#486284] opacity-75">
            Register
          </Link>
          <div className="h-6 w-px bg-[#486284] opacity-80"></div>
          <Link
            href="/login"
            className="font-medium text-[14px] text-white bg-[#486284] px-5 py-2 rounded"
          >
            Log In
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
