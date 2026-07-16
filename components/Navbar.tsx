import Link from "next/link";
import { Search, User, ShoppingBag, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#FAF5F0] px-6 py-4 md:px-12 md:py-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-3xl md:text-4xl tracking-wider font-serif font-medium text-gray-900">
          SEYO
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
          <Link href="/shop" className="text-sm font-medium text-gray-800 hover:text-black transition-colors">
            Shop
          </Link>
          <Link href="/new-in" className="text-sm font-medium text-gray-800 hover:text-black transition-colors">
            New In
          </Link>
          <Link href="/journal" className="text-sm font-medium text-gray-800 hover:text-black transition-colors">
            Journal
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-800 hover:text-black transition-colors">
            About
          </Link>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4 md:space-x-8">
          {/* Search */}
          <button className="flex items-center text-gray-800 hover:text-black transition-colors">
            <Search className="w-5 h-5 stroke-[1.5]" />
            <span className="hidden lg:inline text-xs font-medium tracking-widest ml-2">SEARCH</span>
          </button>

          {/* Bag */}
          <button className="flex items-center text-gray-800 hover:text-black transition-colors relative">
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            <span className="hidden lg:inline text-xs font-medium tracking-widest ml-2">BAG (0)</span>
          </button>

          {/* Account */}
          <button className="hidden sm:flex items-center text-gray-800 hover:text-black transition-colors">
            <User className="w-5 h-5 stroke-[1.5]" />
            <span className="hidden lg:inline text-xs font-medium tracking-widest ml-2">ACCOUNT</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-gray-800 hover:text-black transition-colors">
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </nav>
  );
}
